// ============================================================================
// FEEDBACK BOT — Telegram transport layer.
// The ONLY file that calls api.telegram.org on behalf of the feedback bot.
// ============================================================================

import { TG_API_URL, TG_TIMEOUT_MS, fetchWithTimeout } from './config';

// ── Text helpers ──────────────────────────────────────────────────────────────

export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/** Split long text on line boundaries to stay under Telegram's 4096-char cap. */
function chunkText(text: string, size = 3500): string[] {
  if (text.length <= size) return [text];
  const chunks: string[] = [];
  let buf = '';
  for (const line of text.split('\n')) {
    if (buf && buf.length + line.length + 1 > size) {
      chunks.push(buf);
      buf = line;
    } else {
      buf = buf ? `${buf}\n${line}` : line;
    }
  }
  if (buf) chunks.push(buf);
  return chunks;
}

// ── Core send ─────────────────────────────────────────────────────────────────

/**
 * Send a plain HTML message to any chat_id.
 * Returns the sent message's id on success, null on failure.
 */
export async function tgSend(
  chatId: number,
  text: string,
  opts?: { replyToMessageId?: number; replyMarkup?: unknown },
): Promise<number | null> {
  const chunks = chunkText(text);
  let lastMsgId: number | null = null;

  for (let i = 0; i < chunks.length; i++) {
    const isLast = i === chunks.length - 1;
    const payload: Record<string, unknown> = {
      chat_id: chatId,
      text: chunks[i],
      parse_mode: 'HTML',
      disable_web_page_preview: true,
    };
    if (isLast && opts?.replyToMessageId) payload.reply_to_message_id = opts.replyToMessageId;
    if (isLast && opts?.replyMarkup) payload.reply_markup = opts.replyMarkup;

    try {
      const res = await fetchWithTimeout(`${TG_API_URL}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      }, TG_TIMEOUT_MS);

      if (res.ok) {
        const data = await res.json() as { ok: boolean; result?: { message_id: number } };
        if (data.ok && data.result) lastMsgId = data.result.message_id;
      } else {
        console.error('[fb:tg] sendMessage HTTP', res.status);
      }
    } catch (e) {
      console.error('[fb:tg] sendMessage failed:', e);
    }
  }
  return lastMsgId;
}

/**
 * Forward a message from any chat into the work group.
 * Returns the forwarded message's id in the group (needed for reply mapping).
 */
export async function tgForward(
  fromChatId: number,
  messageId: number,
  toChatId: number,
): Promise<number | null> {
  try {
    const res = await fetchWithTimeout(`${TG_API_URL}/forwardMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: toChatId,
        from_chat_id: fromChatId,
        message_id: messageId,
      }),
    }, TG_TIMEOUT_MS);

    if (!res.ok) {
      console.error('[fb:tg] forwardMessage HTTP', res.status);
      return null;
    }
    const data = await res.json() as { ok: boolean; result?: { message_id: number } };
    return data.ok && data.result ? data.result.message_id : null;
  } catch (e) {
    console.error('[fb:tg] forwardMessage failed:', e);
    return null;
  }
}

/**
 * Send a plain text notification message to the work group with a header line
 * (used when forwarding fails or to send metadata alongside the forwarded msg).
 */
export async function tgSendToGroup(
  groupChatId: number,
  text: string,
  replyToMessageId?: number,
): Promise<number | null> {
  return tgSend(groupChatId, text, { replyToMessageId });
}

/**
 * Copy a message (text/photo/etc.) from one chat to another without the
 * "Forwarded from" header — used for relaying manager replies back to users
 * so it looks like a direct bot message, not a re-forward.
 */
export async function tgCopyMessage(
  fromChatId: number,
  messageId: number,
  toChatId: number,
): Promise<number | null> {
  try {
    const res = await fetchWithTimeout(`${TG_API_URL}/copyMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: toChatId,
        from_chat_id: fromChatId,
        message_id: messageId,
      }),
    }, TG_TIMEOUT_MS);

    if (!res.ok) {
      console.error('[fb:tg] copyMessage HTTP', res.status);
      return null;
    }
    const data = await res.json() as { ok: boolean; result?: { message_id: number } };
    return data.ok && data.result ? data.result.message_id : null;
  } catch (e) {
    console.error('[fb:tg] copyMessage failed:', e);
    return null;
  }
}

/**
 * Answer a callback_query to stop Telegram's button spinner. Best-effort.
 */
export async function tgAnswerCallback(callbackQueryId: string, text?: string): Promise<void> {
  try {
    await fetchWithTimeout(`${TG_API_URL}/answerCallbackQuery`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ callback_query_id: callbackQueryId, ...(text ? { text } : {}) }),
    }, TG_TIMEOUT_MS);
  } catch { /* ignore */ }
}
