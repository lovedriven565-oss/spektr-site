/// <reference types="@cloudflare/workers-types" />

// ============================================================================
// FEEDBACK BOT CONFIG — env, tunables and shared types.
// Reuses TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID (same bot, same work group).
// All KV keys are prefixed with "fb:" so they never collide with CleanScan keys.
// ============================================================================

export const FEEDBACK_BOT_TOKEN     = process.env.TELEGRAM_BOT_TOKEN;
export const FEEDBACK_CHAT_ID       = process.env.TELEGRAM_CHAT_ID;          // work group (negative id)
export const FEEDBACK_WEBHOOK_SECRET = process.env.FEEDBACK_WEBHOOK_SECRET;  // optional security header

export const TG_API_URL = `https://api.telegram.org/bot${FEEDBACK_BOT_TOKEN}`;

// KV key prefixes — must never overlap with CleanScan (no "user:", "daily:", etc.)
export const KV_MSG_PREFIX   = 'fb:msg:';   // fb:msg:{forwarded_msg_id} → user_chat_id
export const KV_RATE_PREFIX  = 'fb:rate:';  // fb:rate:{chat_id}         → rate state

// Tunables
export const RATE_LIMIT_MAX        = 5;       // messages per window per user
export const RATE_LIMIT_WINDOW_SEC = 60;      // sliding window seconds
export const MSG_MAPPING_TTL_SEC   = 60 * 60 * 24 * 7; // 7 days — keep reply thread alive
export const TG_TIMEOUT_MS         = 15_000;

// Greeting shown when the user sends /start or any first message
export const START_MESSAGE =
  'Привет! Это канал обратной связи Spectrclean.\n\n' +
  'Напишите ваш вопрос, отзыв или пожелание — менеджер ответит в течение рабочего дня.';

export const CONFIRM_MESSAGE =
  '✅ Сообщение принято. Ответим в ближайшее время.';

export const RATE_LIMIT_MESSAGE =
  '⏳ Вы отправляете сообщения слишком часто. Пожалуйста, подождите минуту.';

// Lightweight fetch with hard deadline — same pattern as CleanScan (CleanScan is NOT imported here)
export function fetchWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs: number,
): Promise<Response> {
  return fetch(url, { ...init, signal: AbortSignal.timeout(timeoutMs) });
}
