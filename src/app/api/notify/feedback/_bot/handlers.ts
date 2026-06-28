// ============================================================================
// FEEDBACK BOT — orchestration layer.
//
// Pipelines:
//   A. User message  → forward to work group → store msg_id mapping → ack user
//   B. Manager reply (reply_to_message in the group) → route back to user
//   C. Commands (/start, /services, /prices, /quote, /contacts, /help)
//   D. Callback queries (inline button taps)
//   E. Reply keyboard button taps (text → callback mapping)
//
// Safety rules:
//   • This file never touches CleanScan modules.
//   • All failures are isolated — a crash here never affects /api/v2-lead.
//   • Group messages NOT in reply to a forwarded feedback are silently ignored.
// ============================================================================

import {
  FEEDBACK_CHAT_ID,
  RATE_LIMIT_MAX,
  START_MESSAGE,
  CONFIRM_MESSAGE,
  RATE_LIMIT_MESSAGE,
  REPLY_HINT,
  SERVICES_MESSAGE,
  PRICES_MESSAGE,
  QUOTE_MESSAGE,
  CONTACTS_MESSAGE,
  HELP_MESSAGE,
  CALLBACK_MESSAGES,
  TEXT_TO_CALLBACK,
  buildStartInlineKeyboard,
  buildMainKeyboard,
} from './config';
import { escapeHtml, tgSend, tgForward, tgCopyMessage, tgSendToGroup, tgAnswerCallback } from './telegram';
import { saveMsgMapping, getMsgMapping, hitRateLimit } from './kv';

// ── Types ─────────────────────────────────────────────────────────────────────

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
  forward_date?: number;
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
  callback_query?: { id: string; from: TgUser; message?: TgMessage; data?: string };
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function displayName(user: TgUser): string {
  const full = [user.first_name, user.last_name].filter(Boolean).join(' ');
  return user.username ? `${full} (@${user.username})` : full;
}

function managerName(user: TgUser): string {
  const full = [user.first_name, user.last_name].filter(Boolean).join(' ');
  return full || (user.username ? `@${user.username}` : 'Менеджер');
}

function isFromGroup(msg: TgMessage): boolean {
  const gid = FEEDBACK_CHAT_ID ? parseInt(FEEDBACK_CHAT_ID, 10) : NaN;
  return msg.chat.id === gid;
}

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

  const count = await hitRateLimit(userChatId);
  if (count > RATE_LIMIT_MAX) {
    await tgSend(userChatId, RATE_LIMIT_MESSAGE);
    return;
  }

  const groupChatId = FEEDBACK_CHAT_ID ? parseInt(FEEDBACK_CHAT_ID, 10) : null;
  if (!groupChatId || isNaN(groupChatId)) {
    console.error('[fb:handlers] FEEDBACK_CHAT_ID not configured');
    await tgSend(userChatId, '⚠️ Технический сбой. Пожалуйста, свяжитесь с нами по телефону +375 29 186-98-88.');
    return;
  }

  const userName = user ? escapeHtml(displayName(user)) : 'Аноним';
  const header = `📨 <b>Обратная связь от ${userName}</b> (id: <code>${userChatId}</code>)`;
  const headerMsgId = await tgSendToGroup(groupChatId, header);

  const forwardedMsgId = await tgForward(userChatId, msg.message_id, groupChatId);

  if (forwardedMsgId !== null) {
    await saveMsgMapping(forwardedMsgId, userChatId);
    console.log(`[fb:handlers] forwarded msg ${msg.message_id} from ${userChatId} → group msg ${forwardedMsgId}`);
  } else {
    const body = msg.text ?? msg.caption ?? '(медиафайл без текста)';
    const fallbackText = `${header}\n\n<blockquote>${escapeHtml(body)}</blockquote>`;
    const sentMsgId = await tgSendToGroup(groupChatId, fallbackText);
    if (sentMsgId !== null) {
      await saveMsgMapping(sentMsgId, userChatId);
      console.log(`[fb:handlers] fallback text sent, group msg ${sentMsgId} ← user ${userChatId}`);
    }
  }

  await tgSend(userChatId, CONFIRM_MESSAGE);
}

// ── Pipeline B: manager reply → user ─────────────────────────────────────────

async function handleManagerReply(msg: TgMessage): Promise<void> {
  if (!msg.reply_to_message) return;

  const repliedToMsgId = msg.reply_to_message.message_id;
  const userChatId = await getMsgMapping(repliedToMsgId);

  if (!userChatId) {
    console.log(`[fb:handlers] no user mapping for group msg ${repliedToMsgId} — ignoring reply`);
    return;
  }

  const copied = await tgCopyMessage(msg.chat.id, msg.message_id, userChatId);

  if (copied !== null) {
    console.log(`[fb:handlers] reply relayed to user ${userChatId} (group msg ${msg.message_id})`);
    // Send specialist name + reply hint so the user knows who replied and can continue
    if (msg.from) {
      const nameLine = `— ${escapeHtml(managerName(msg.from))}, Спектр Клининг${REPLY_HINT}`;
      await tgSend(userChatId, nameLine);
    }
  } else {
    const body = msg.text ?? msg.caption ?? '(медиафайл)';
    const nameSuffix = msg.from ? `\n\n— ${escapeHtml(managerName(msg.from))}, Спектр Клининг${REPLY_HINT}` : REPLY_HINT;
    await tgSend(userChatId, escapeHtml(body) + nameSuffix);
    console.warn(`[fb:handlers] copyMessage failed, sent plain text fallback to ${userChatId}`);
  }
}

// ── Commands ──────────────────────────────────────────────────────────────────

const COMMAND_MESSAGES: Record<string, string> = {
  '/services': SERVICES_MESSAGE,
  '/prices':   PRICES_MESSAGE,
  '/quote':    QUOTE_MESSAGE,
  '/contacts': CONTACTS_MESSAGE,
  '/help':     HELP_MESSAGE,
};

async function handleCommand(msg: TgMessage): Promise<void> {
  const text = msg.text?.trim() ?? '';
  const cmd = text.split(' ')[0].toLowerCase();

  if (cmd === '/start' || cmd.startsWith('/start')) {
    await tgSend(msg.chat.id, START_MESSAGE, { replyMarkup: buildStartInlineKeyboard() });
    // Also show persistent keyboard on first interaction
    await tgSend(msg.chat.id, '👇 Кнопки доступны внизу экрана.', { replyMarkup: buildMainKeyboard() });
    return;
  }

  const response = COMMAND_MESSAGES[cmd];
  if (response) {
    await tgSend(msg.chat.id, response);
  } else {
    // Unknown command — treat as user message
    await handleUserMessage(msg);
  }
}

// ── Callback queries (inline button taps) ─────────────────────────────────────

async function handleCallbackQuery(cb: TgUpdate['callback_query']): Promise<void> {
  if (!cb) return;
  const data = cb.data ?? '';
  const chatId = cb.from.id;

  // Answer the callback to stop the spinner
  await tgAnswerCallback(cb.id);

  if (data === 'cmd:start') {
    await tgSend(chatId, START_MESSAGE, { replyMarkup: buildStartInlineKeyboard() });
    return;
  }

  const response = CALLBACK_MESSAGES[data];
  if (response) {
    await tgSend(chatId, response);
  }
}

// ── Top-level router ──────────────────────────────────────────────────────────

export async function handleUpdate(update: TgUpdate): Promise<void> {
  // ── Callback query (inline button tap) ──
  if (update.callback_query) {
    await handleCallbackQuery(update.callback_query);
    return;
  }

  const msg = update.message ?? update.edited_message;
  if (!msg) return;

  const text = msg.text?.trim() ?? '';

  // ── Manager reply from work group ──
  if (isManagerReply(msg)) {
    await handleManagerReply(msg);
    return;
  }

  // ── Any other group message — ignore ──
  if (isFromGroup(msg)) return;

  // ── Reply keyboard button tap (text matches a button label) ──
  if (TEXT_TO_CALLBACK[text]) {
    const response = CALLBACK_MESSAGES[TEXT_TO_CALLBACK[text]];
    if (response) {
      await tgSend(msg.chat.id, response);
      return;
    }
  }

  // ── Commands (/start, /services, etc.) ──
  if (text.startsWith('/')) {
    await handleCommand(msg);
    return;
  }

  // ── Regular user message (text, photo, voice, etc.) ──
  await handleUserMessage(msg);
}
