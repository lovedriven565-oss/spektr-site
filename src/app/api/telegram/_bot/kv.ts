/// <reference types="@cloudflare/workers-types" />
// ============================================================================
// KV — the ONLY module that touches CONVERSATIONS_KV. History, analytics,
// rate-limit, daily quota, referral counters, compare-flow state and update
// idempotency all live here.
//
// FAIL-SAFE DESIGN (p.2):
//   • A thin wrapper (kvGet/kvPut/kvDelete/kvList) that NEVER throws, applies a
//     hard per-op timeout (KV can hang and silently eat the waitUntil budget)
//     and feeds a CIRCUIT BREAKER. After N consecutive failures the breaker
//     opens for a cooldown: reads short-circuit to safe defaults instead of
//     hammering a sick KV and timing out every call.
//   • Most operations FAIL OPEN (analytics, history, rate-limit, dedup): losing
//     them is harmless, the bot must keep answering.
//   • The DAILY QUOTA is the exception. Pure fail-open would turn a KV outage
//     into "unlimited free audits". Instead it FAILS SOFT: when KV is
//     unavailable we degrade to an IN-ISOLATE fallback counter so the 3/day
//     limit is still enforced (per isolate/PoP — ephemeral, not global, but it
//     plugs the "infinite limit" hole honestly without durable state).
// ============================================================================

import { getRequestContext } from '@cloudflare/next-on-pages';
import {
    type Message,
    type CompareState,
    HISTORY_TTL_SECONDS,
    MAX_HISTORY_LENGTH,
    RATE_LIMIT_WINDOW_SEC,
    DAILY_TTL_SECONDS,
    DAILY_LIMIT_MAX,
    REFERRAL_BONUS_PER_INVITE,
    REFERRAL_BONUS_CAP,
    COMPARE_TTL_SECONDS,
} from './config';

// ============================================================================
// LOW-LEVEL FAIL-SAFE WRAPPER + CIRCUIT BREAKER
// ============================================================================

// KV ops have no AbortSignal in Workers, so we race them against a timer. A
// hung KV must never consume the whole ctx.waitUntil budget.
const KV_OP_TIMEOUT_MS = 5_000;
// Open the breaker after this many consecutive failures...
const CB_FAILURE_THRESHOLD = 3;
// ...and keep it open (short-circuit reads) for this cooldown before retrying.
const CB_COOLDOWN_MS = 30_000;

let cbConsecutiveFailures = 0;
let cbOpenUntil = 0;

// Breaker closed (KV considered usable) when the cooldown has elapsed.
function kvBreakerClosed(): boolean {
    return Date.now() >= cbOpenUntil;
}

function recordKvSuccess(): void {
    cbConsecutiveFailures = 0;
    cbOpenUntil = 0;
}

function recordKvFailure(): void {
    cbConsecutiveFailures += 1;
    if (cbConsecutiveFailures >= CB_FAILURE_THRESHOLD) {
        cbOpenUntil = Date.now() + CB_COOLDOWN_MS;
        cbConsecutiveFailures = 0;
        console.error(`[KV] circuit breaker OPEN for ${CB_COOLDOWN_MS}ms`);
    }
}

// Returns the bound KV namespace, or null if the request context / binding is
// unavailable (e.g. local `next dev`, or a missing binding). Never throws.
function getBinding(): any | null {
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
        new Promise<T>((_, reject) => setTimeout(() => reject(new Error('KV op timeout')), ms)),
    ]);
}

// Reports whether KV is currently expected to work (binding present + breaker
// closed). Callers that need degraded behaviour (quota) branch on this.
export function kvHealthy(): boolean {
    return kvBreakerClosed() && getBinding() !== null;
}

async function kvGet(key: string): Promise<string | null> {
    if (!kvBreakerClosed()) return null;
    const kv = getBinding();
    if (!kv) return null;
    try {
        const value = await withTimeout(kv.get(key), KV_OP_TIMEOUT_MS) as string | null;
        recordKvSuccess();
        return value;
    } catch (e) {
        console.error('[KV] get failed:', key, e);
        recordKvFailure();
        return null;
    }
}

async function kvPut(key: string, value: string, options?: { expirationTtl?: number }): Promise<boolean> {
    if (!kvBreakerClosed()) return false;
    const kv = getBinding();
    if (!kv) return false;
    try {
        await withTimeout(kv.put(key, value, options), KV_OP_TIMEOUT_MS);
        recordKvSuccess();
        return true;
    } catch (e) {
        console.error('[KV] put failed:', key, e);
        recordKvFailure();
        return false;
    }
}

async function kvDelete(key: string): Promise<void> {
    if (!kvBreakerClosed()) return;
    const kv = getBinding();
    if (!kv) return;
    try {
        await withTimeout(kv.delete(key), KV_OP_TIMEOUT_MS);
        recordKvSuccess();
    } catch (e) {
        console.error('[KV] delete failed:', key, e);
        recordKvFailure();
    }
}

// List is only used by the admin /stats command. Unlike the others it THROWS
// on failure so the caller can show an explicit "KV error" message (and so the
// breaker is fed). Returns the raw list result.
async function kvList(prefix: string): Promise<{ keys: Array<{ name: string }> }> {
    const kv = getBinding();
    if (!kv) throw new Error('KV binding unavailable');
    try {
        const result = await withTimeout(kv.list({ prefix }), KV_OP_TIMEOUT_MS) as { keys: Array<{ name: string }> };
        recordKvSuccess();
        return result;
    } catch (e) {
        recordKvFailure();
        throw e;
    }
}

// --- Conversation history -------------------------------------------------

export async function getConversationHistory(chatId: number): Promise<Message[]> {
    const historyJson = await kvGet(String(chatId));
    if (!historyJson) return [];
    try {
        return JSON.parse(historyJson) as Message[];
    } catch (e) {
        console.error('Failed to parse conversation history:', e);
        return [];
    }
}

// COST GUARD ("context tax"): the history we persist to KV must stay strictly
// TEXTUAL. If any media part (inline_data / inlineData / file_data / fileData)
// ever leaks into a saved message, every subsequent turn would re-ship that
// base64 blob to Gemini as context — paying for the same image again and again
// and eventually blowing the context window. Images are meant to be sent to the
// model EXACTLY ONCE (attached to the live message), never replayed from memory.
//
// We strip media at the single KV write boundary so no current/future handler
// can reintroduce the leak. A message left with no text parts is collapsed to a
// neutral placeholder so the user/model turn structure (and alternation) stays
// intact for the next Gemini call.
const MEDIA_PART_KEYS = ['inline_data', 'inlineData', 'file_data', 'fileData'] as const;

function sanitizeHistoryForStorage(history: Message[]): Message[] {
    return history.map((message) => {
        const parts = Array.isArray(message.parts) ? message.parts : [];
        const textParts = parts.filter((part) => {
            if (!part || typeof part !== 'object') return false;
            // Drop anything carrying a media payload, keep only real text parts.
            const hasMedia = MEDIA_PART_KEYS.some((key) => key in part);
            return !hasMedia && typeof part.text === 'string';
        });
        return {
            role: message.role,
            parts: textParts.length > 0 ? textParts : [{ text: '[вложение]' }],
        };
    });
}

export async function saveConversationHistory(chatId: number, history: Message[]): Promise<void> {
    // 1) Strip media so we never persist (and later re-ship) heavy base64 blobs.
    history = sanitizeHistoryForStorage(history);
    // 2) Prune history to avoid growing indefinitely
    if (history.length > MAX_HISTORY_LENGTH) {
        history = history.slice(history.length - MAX_HISTORY_LENGTH);
    }
    // Save in the background via ctx.waitUntil when available, so a slow KV put
    // never delays the user. Falls back to a plain fire-and-forget kvPut.
    const payload = JSON.stringify(history);
    try {
        const { ctx } = getRequestContext();
        ctx.waitUntil(kvPut(String(chatId), payload, { expirationTtl: HISTORY_TTL_SECONDS }));
    } catch {
        // No Cloudflare context (e.g. local dev): just attempt the write.
        await kvPut(String(chatId), payload, { expirationTtl: HISTORY_TTL_SECONDS });
    }
}

// --- Analytics counters (no atomic incr; fine for MVP stats) --------------

/**
 * Tracks unique users by checking and setting a key in the KV store.
 * Returns true for a first-time user. Fails open (returns false) on KV trouble.
 */
export async function trackUniqueUser(chatId: number): Promise<boolean> {
    const userKey = `user:${chatId}`;
    const userExists = await kvGet(userKey);
    if (userExists === null) {
        // Note: a KV read failure also yields null here, so on a degraded KV we
        // may re-greet a returning user. Harmless (matches prior fail-open).
        const wrote = await kvPut(userKey, '1');
        return wrote; // only treat as "new" if we actually persisted the marker
    }
    return false;
}

export async function bumpCounter(key: string, by = 1): Promise<void> {
    const current = parseInt((await kvGet(key)) || '0', 10) || 0;
    await kvPut(key, String(current + by));
}

export async function readCounter(key: string): Promise<number> {
    return parseInt((await kvGet(key)) || '0', 10) || 0;
}

// Counts unique users for the /stats command (prefix scan over user:* keys).
// Throws on KV failure so the admin handler reports it explicitly.
export async function countUniqueUsers(): Promise<number> {
    const list = await kvList('user:');
    return list.keys.length;
}

// --- Rate limit -----------------------------------------------------------

// Per-user sliding-window rate limit backed by KV. Returns the request count
// inside the active window so the caller can notify the user exactly once when
// the limit is first exceeded. Fails OPEN (returns 0) on any KV trouble — the
// daily quota is the abuse backstop, the rate limit is just anti-flood.
export async function hitRateLimit(chatId: number): Promise<number> {
    const key = `rate:${chatId}`;
    const now = Date.now();
    const raw = await kvGet(key);
    if (raw === null && !kvHealthy()) return 0; // degraded: don't block

    let count = 0;
    let windowStart = now;
    if (raw) {
        try {
            const parsed = JSON.parse(raw) as { count: number; windowStart: number };
            if (now - parsed.windowStart < RATE_LIMIT_WINDOW_SEC * 1000) {
                count = parsed.count;
                windowStart = parsed.windowStart;
            }
        } catch { /* corrupt value: treat as a fresh window */ }
    }
    count += 1;
    await kvPut(key, JSON.stringify({ count, windowStart }), { expirationTtl: RATE_LIMIT_WINDOW_SEC });
    return count;
}

// --- Daily quota (FAIL-SOFT with in-isolate fallback) ---------------------

// Календарный день по Europe/Minsk (UTC+3): квота сбрасывается в местную полночь.
export function minskDateKey(): string {
    return new Date(Date.now() + 3 * 60 * 60 * 1000).toISOString().slice(0, 10); // YYYY-MM-DD
}

// In-isolate fallback counter, used ONLY when KV is unavailable so a storage
// outage cannot disable the daily limit. Ephemeral and per-isolate by design.
const fallbackDaily = new Map<string, number>();
function pruneFallbackDaily(): void {
    // Bound memory the same way the in-memory update dedup set is bounded.
    if (fallbackDaily.size > 5000) {
        const oldest = fallbackDaily.keys().next().value;
        if (oldest !== undefined) fallbackDaily.delete(oldest);
    }
}

// Дневная квота на пользователя. Неатомарный read-modify-write (компромисс для
// N=3). При здоровом KV пишем туда; при сбое — деградируем на in-isolate Map,
// чтобы лимит продолжал действовать. Возвращает порядковый номер за сутки.
export async function hitDailyQuota(chatId: number): Promise<number> {
    const key = `daily:${chatId}:${minskDateKey()}`;
    if (kvHealthy()) {
        const raw = await kvGet(key);
        // kvGet returns null both for "absent" and "read failed". If the read
        // failed the breaker/health flips, so re-check before trusting it.
        if (kvHealthy()) {
            const current = parseInt(raw || '0', 10) || 0;
            const next = current + 1;
            const wrote = await kvPut(key, String(next), { expirationTtl: DAILY_TTL_SECONDS });
            if (wrote) return next;
        }
    }
    // Degraded path: enforce the limit within this isolate.
    const next = (fallbackDaily.get(key) || 0) + 1;
    fallbackDaily.set(key, next);
    pruneFallbackDaily();
    console.warn('[KV] daily quota degraded to in-isolate fallback for', key);
    return next;
}

// Возврат одного списания дневной квоты, когда разбор не состоялся по нашей
// вине. Не уходит ниже нуля. Зеркалит hitDailyQuota: KV при здоровье, иначе Map.
export async function refundDailyQuota(chatId: number): Promise<void> {
    const key = `daily:${chatId}:${minskDateKey()}`;
    if (kvHealthy()) {
        const current = parseInt((await kvGet(key)) || '0', 10) || 0;
        if (current > 0) {
            const wrote = await kvPut(key, String(current - 1), { expirationTtl: DAILY_TTL_SECONDS });
            if (wrote) return;
        } else {
            return;
        }
    }
    const fb = fallbackDaily.get(key) || 0;
    if (fb > 0) fallbackDaily.set(key, fb - 1);
}

// Read-only daily quota lookup (does NOT increment) for the /limit command.
export async function readDailyQuota(chatId: number): Promise<number> {
    const key = `daily:${chatId}:${minskDateKey()}`;
    if (kvHealthy()) {
        const raw = await kvGet(key);
        if (kvHealthy()) return parseInt(raw || '0', 10) || 0;
    }
    return fallbackDaily.get(key) || 0;
}

// Эффективный дневной лимит = база + бонус за приглашённых друзей (с потолком).
// Fail-soft: при сбое KV readCounter вернёт 0 → юзер получит базовый лимит.
export async function effectiveDailyLimit(chatId: number): Promise<number> {
    const referrals = await readCounter(`ref:${chatId}`);
    const bonus = Math.min(referrals * REFERRAL_BONUS_PER_INVITE, REFERRAL_BONUS_CAP);
    return DAILY_LIMIT_MAX + bonus;
}

// --- Update idempotency ---------------------------------------------------

// Cross-isolate idempotency for Telegram retries (the in-memory Set only covers
// a single isolate). TTL keeps the namespace from growing unbounded. Fails OPEN
// (returns false = "not a duplicate") so a KV outage never drops a real update.
export async function isDuplicateUpdate(updateId: number): Promise<boolean> {
    const key = `update:${updateId}`;
    if (await kvGet(key)) return true;
    await kvPut(key, '1', { expirationTtl: 600 });
    return false;
}

// --- Compare-flow state ---------------------------------------------------

export async function getCompareState(chatId: number): Promise<CompareState | null> {
    const raw = await kvGet(`compare:${chatId}`);
    if (!raw) return null;
    try {
        return JSON.parse(raw) as CompareState;
    } catch {
        return null;
    }
}

export async function setCompareState(chatId: number, state: CompareState): Promise<void> {
    await kvPut(`compare:${chatId}`, JSON.stringify(state), { expirationTtl: COMPARE_TTL_SECONDS });
}

export async function clearCompareState(chatId: number): Promise<void> {
    await kvDelete(`compare:${chatId}`);
}
