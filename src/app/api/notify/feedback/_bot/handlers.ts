// ============================================================================
// FEEDBACK BOT — orchestration layer.
//
// Two pipelines:
//   A. User message  → forward to work group → store msg_id mapping → ack user
//   B. Manager reply (reply_to_message in the group) → route back to user
//
// Safety rules:
//   • This file never touches CleanScan modules.
//   • All failures are isolated — a crash here never affects /api/v2-lead.
//   • Group messages NOT in reply to a forwarded feedback are silently ignored
//     so normal group chat is unaffected.
// ============================================================================

import {
  FEEDBACK_CHAT_ID,
  RATE_LIMIT_MAX,
  START_MESSAGE,
  CONFIRM_MESSAGE,
  RATE_LIMIT_MESSAGE,
} from './config';
import { escapeHtml, tgSend, tgForward, tgCopyMessage, tgSendToGroup } from './telegram';
import { saveMsgMapping, getMsgMapping, hitRateLimit } from './kv';

// ── Types (minimal — we only type what we actually read) ──────────────────────

interface TgUser {
  id: number;
  first_name?: string;
  last_name?: string;
  username?: string;
}

interface TgChat {
  id: number;
  type: 'private' | 'group' | 'supergroup' | 'channel';
}

interface TgMessage {
  message_id: number;
  from?: TgUser;
  chat: TgChat;
  text?: string;
  caption?: string;
  reply_to_message?: TgMessage;
  photo?: unknown[];
  document?: unknown;
  sticker?: unknown;
  voice?: unknown;
  video?: unknown;
  audio?: unknown;
}

interface TgUpdate {
  update_id: number;
  message?: TgMessage;
  edited_message?: TgMessage;
  callback_query?: { id: string; from: TgUser; message?: TgMessage };
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function displayName(user: TgUser): string {
  const full = [user.first_name, user.last_name].filter(Boolean).join(' ');
  return user.username ? `${full} (@${user.username})` : full;
}

/** True when a message comes from the work group (negative chat id). */
function isFromGroup(msg: TgMessage): boolean {
  const gid = FEEDBACK_CHAT_ID ? parseInt(FEEDBACK_CHAT_ID, 10) : NaN;
  return msg.chat.id === gid;
}

/**
 * True when a group message is a reply to a previously forwarded user message.
 * Telegram sets reply_to_message.forward_date on forwarded messages.
 */
function isManagerReply(msg: TgMessage): boolean {
  return (
    isFromGroup(msg) &&
    !!msg.reply_to_message &&
    !!msg.reply_to_message.forward_date
  );
}

// ── Pipeline A: user → group ──────────────────────────────────────────────────

async function handleUserMessage(msg: TgMessage): Promise<void> {
  const userChatId = msg.chat.id;
  const user = msg.from;

  // Rate limit check
  const count = await hitRateLimit(userChatId);
  if (count > RATE_LIMIT_MAX) {
    await tgSend(userChatId, RATE_LIMIT_MESSAGE);
    return;
  }

  const groupChatId = FEEDBACK_CHAT_ID ? parseInt(FEEDBACK_CHAT_ID, 10) : null;
  if (!groupChatId || isNaN(groupChatId)) {
    console.error('[fb:handlers] FEEDBACK_CHAT_ID not configured');
    await tgSend(userChatId, '⚠️ Технический сбой. Пожалуйста, свяжитесь с нами по телефону.');
    return;
  }

  // 1. Send a header line to the group so managers see context even for media
  const userName = user ? escapeHtml(displayName(user)) : 'Аноним';
  const header = `📨 <b>Обратная связь от ${userName}</b> (id: <code>${userChatId}</code>)`;
  const headerMsgId = await tgSendToGroup(groupChatId, header);

  // 2. Forward the actual message (preserves photos, stickers, voice, etc.)
  const forwardedMsgId = await tgForward(userChatId, msg.message_id, groupChatId);

  if (forwardedMsgId !== null) {
    // 3. Persist mapping so reply routing works
    await saveMsgMapping(forwardedMsgId, userChatId);
    console.log(`[fb:handlers] forwarded msg ${msg.message_id} from ${userChatId} → group msg ${forwardedMsgId}`);
  } else {
    // Forward failed (e.g. the user blocked forwarding) — fall back to quoting text
    const body = msg.text ?? msg.caption ?? '(медиафайл без текста)';
    const fallbackText = `${header}\n\n<blockquote>${escapeHtml(body)}</blockquote>`;
    const sentMsgId = await tgSendToGroup(groupChatId, fallbackText);
    if (sentMsgId !== null) {
      await saveMsgMapping(sentMsgId, userChatId);
      console.log(`[fb:handlers] fallback text sent, group msg ${sentMsgId} ← user ${userChatId}`);
    }
  }

  // 4. Acknowledge the user
  await tgSend(userChatId, CONFIRM_MESSAGE);
}

// ── Pipeline B: manager reply → user ─────────────────────────────────────────

async function handleManagerReply(msg: TgMessage): Promise<void> {
  if (!msg.reply_to_message) return;

  const repliedToMsgId = msg.reply_to_message.message_id;
  const userChatId = await getMsgMapping(repliedToMsgId);

  if (!userChatId) {
    // No mapping found: reply is to an old message or a non-feedback message
    console.log(`[fb:handlers] no user mapping for group msg ${repliedToMsgId} — ignoring reply`);
    return;
  }

  // Use copyMessage so the user receives the reply as a clean bot message
  // (no "Forwarded from group" header which would confuse them)
  const copied = await tgCopyMessage(msg.chat.id, msg.message_id, userChatId);

  if (copied !== null) {
    console.log(`[fb:handlers] reply relayed to user ${userChatId} (group msg ${msg.message_id})`);
  } else {
    // copyMessage failed — send a plain text fallback
    const body = msg.text ?? msg.caption ?? '(медиафайл)';
    await tgSend(userChatId, escapeHtml(body));
    console.warn(`[fb:handlers] copyMessage failed, sent plain text fallback to ${userChatId}`);
  }
}

// ── /start command ────────────────────────────────────────────────────────────

async function handleStart(msg: TgMessage): Promise<void> {
  await tgSend(msg.chat.id, START_MESSAGE);
}

// ── Top-level router ──────────────────────────────────────────────────────────

export async function handleUpdate(update: TgUpdate): Promise<void> {
  const msg = update.message ?? update.edited_message;
  if (!msg) return; // callback_query and other update types are intentionally ignored

  const text = msg.text?.trim() ?? '';

  // ── Case 1: manager reply from work group ──
  if (isManagerReply(msg)) {
    await handleManagerReply(msg);
    return;
  }

  // ── Case 2: any other group message — ignore silently ──
  if (isFromGroup(msg)) return;

  // ── Case 3: private chat — /start ──
  if (text === '/start' || text.startsWith('/start ')) {
    await handleStart(msg);
    return;
  }

  // ── Case 4: private chat — any other message (text, photo, voice, etc.) ──
  await handleUserMessage(msg);
}
