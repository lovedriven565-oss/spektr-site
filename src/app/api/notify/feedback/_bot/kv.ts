/// <reference types="@cloudflare/workers-types" />

// ============================================================================
// FEEDBACK KV — persists two things:
//   1. fb:msg:{forwarded_msg_id}  → user_chat_id  (for manager reply routing)
//   2. fb:rate:{chat_id}          → sliding-window rate state
//
// Reuses the same CONVERSATIONS_KV binding as CleanScan. All keys carry the
// "fb:" prefix so they never collide. Fail-safe design: every op has a timeout
// and a circuit breaker; failures are non-fatal (fail-open except where noted).
// ============================================================================

import { getRequestContext } from '@cloudflare/next-on-pages';
import {
  KV_MSG_PREFIX,
  KV_RATE_PREFIX,
  RATE_LIMIT_MAX,
  RATE_LIMIT_WINDOW_SEC,
  MSG_MAPPING_TTL_SEC,
} from './config';

// ── Low-level wrapper ─────────────────────────────────────────────────────────

const KV_OP_TIMEOUT_MS     = 4_000;
const CB_FAILURE_THRESHOLD = 3;
const CB_COOLDOWN_MS       = 30_000;

let cbFailures = 0;
let cbOpenUntil = 0;

function breakerClosed(): boolean { return Date.now() >= cbOpenUntil; }

function onSuccess(): void { cbFailures = 0; cbOpenUntil = 0; }

function onFailure(): void {
  cbFailures += 1;
  if (cbFailures >= CB_FAILURE_THRESHOLD) {
    cbOpenUntil = Date.now() + CB_COOLDOWN_MS;
    cbFailures = 0;
    console.error('[fb:KV] circuit breaker OPEN');
  }
}

function getKV(): any | null {
  try {
    const { env } = getRequestContext();
    return (env as any).CONVERSATIONS_KV ?? null;
  } catch {
    return null;
  }
}

function withTimeout<T>(p: Promise<T>, ms: number): Promise<T> {
  return Promise.race([
    p,
    new Promise<T>((_, rej) => setTimeout(() => rej(new Error('KV timeout')), ms)),
  ]);
}

async function kvGet(key: string): Promise<string | null> {
  if (!breakerClosed()) return null;
  const kv = getKV();
  if (!kv) return null;
  try {
    const v = await withTimeout(kv.get(key), KV_OP_TIMEOUT_MS) as string | null;
    onSuccess();
    return v;
  } catch (e) {
    console.error('[fb:KV] get failed:', key, e);
    onFailure();
    return null;
  }
}

async function kvPut(key: string, value: string, opts?: { expirationTtl?: number }): Promise<boolean> {
  if (!breakerClosed()) return false;
  const kv = getKV();
  if (!kv) return false;
  try {
    await withTimeout(kv.put(key, value, opts), KV_OP_TIMEOUT_MS);
    onSuccess();
    return true;
  } catch (e) {
    console.error('[fb:KV] put failed:', key, e);
    onFailure();
    return false;
  }
}

// ── Public API ────────────────────────────────────────────────────────────────

/**
 * Persist forwarded_msg_id → user_chat_id so the manager's reply can be routed
 * back to the correct user. TTL = 7 days (MSG_MAPPING_TTL_SEC).
 * Fail-open: if KV is down we just lose the reply thread (graceful degradation).
 */
export async function saveMsgMapping(forwardedMsgId: number, userChatId: number): Promise<void> {
  await kvPut(
    `${KV_MSG_PREFIX}${forwardedMsgId}`,
    String(userChatId),
    { expirationTtl: MSG_MAPPING_TTL_SEC },
  );
}

/**
 * Resolve forwarded_msg_id → user_chat_id.
 * Returns null when: mapping not found, KV unavailable, or TTL expired.
 */
export async function getMsgMapping(forwardedMsgId: number): Promise<number | null> {
  const raw = await kvGet(`${KV_MSG_PREFIX}${forwardedMsgId}`);
  if (!raw) return null;
  const n = parseInt(raw, 10);
  return isNaN(n) ? null : n;
}

/**
 * Sliding-window rate limiter. Returns the request count in the current window.
 * Fail-open (returns 0) when KV is unavailable — daily abuse is rare enough
 * that this is an acceptable trade-off for a feedback channel.
 */
export async function hitRateLimit(chatId: number): Promise<number> {
  const key = `${KV_RATE_PREFIX}${chatId}`;
  const now = Date.now();
  const raw = await kvGet(key);
  if (raw === null && !breakerClosed()) return 0; // degraded → don't block

  let count = 0;
  let windowStart = now;
  if (raw) {
    try {
      const parsed = JSON.parse(raw) as { count: number; windowStart: number };
      if (now - parsed.windowStart < RATE_LIMIT_WINDOW_SEC * 1000) {
        count = parsed.count;
        windowStart = parsed.windowStart;
      }
    } catch { /* corrupt — treat as fresh window */ }
  }
  count += 1;
  await kvPut(
    key,
    JSON.stringify({ count, windowStart }),
    { expirationTtl: RATE_LIMIT_WINDOW_SEC * 2 },
  );
  return count;
}

export { breakerClosed as kvHealthy };
