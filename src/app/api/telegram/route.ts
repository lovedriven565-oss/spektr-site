/// <reference types="@cloudflare/workers-types" />
import { getRequestContext } from '@cloudflare/next-on-pages';
import { z } from 'zod';

export const runtime = 'edge';

const TELEGRAM_AI_BOT_TOKEN = process.env.TELEGRAM_AI_BOT_TOKEN;
const TELEGRAM_API_URL = `https://api.telegram.org/bot${TELEGRAM_AI_BOT_TOKEN}`;
const GOOGLE_CLOUD_PROJECT_ID = process.env.GOOGLE_CLOUD_PROJECT_ID;
const GOOGLE_CLOUD_REGION = process.env.GOOGLE_CLOUD_REGION || 'us-central1';
const ADMIN_CHAT_ID = 1184651845;
const BOT_USERNAME = 'CleanScan_Ai_bot';
const TELEGRAM_WEBHOOK_SECRET = process.env.TELEGRAM_WEBHOOK_SECRET;
const RATE_LIMIT_MAX = 12;          // max requests per window per chat
const RATE_LIMIT_WINDOW_SEC = 60;   // sliding window length in seconds
const DAILY_LIMIT_MAX = 5;          // базовых AI-разборов на пользователя в сутки
const REFERRAL_BONUS_PER_INVITE = 2; // +разборов в день за каждого приглашённого друга
const REFERRAL_BONUS_CAP = 20;      // потолок бонуса от рефералов (анти-абуз)
const DAILY_TTL_SECONDS = 60 * 60 * 48; // 48ч: ключ самоочищается, покрывает сдвиг таймзоны
const VERTEX_TIMEOUT_MS = 25_000;   // Vertex AI может думать долго, но не дольше бюджета waitUntil
const TELEGRAM_TIMEOUT_MS = 15_000; // getFile / скачивание файла / sendMessage
const MAX_IMAGE_BYTES = 8 * 1024 * 1024; // 8 МБ: защита памяти изолята от тяжёлых document-картинок

// Любой внешний fetch должен иметь жёсткий дедлайн: на Cloudflare у waitUntil
// ограниченный бюджет, а зависший Gemini/Telegram молча убивает фоновую задачу.
// AbortSignal.timeout бросит TimeoutError, который ловится вызывающим try/catch.
function fetchWithTimeout(url: string, init: RequestInit, timeoutMs: number): Promise<Response> {
    return fetch(url, { ...init, signal: AbortSignal.timeout(timeoutMs) });
}

// --- SYSTEM INSTRUCTION FOR VERTEX AI ---
const SYSTEM_INSTRUCTION = `--- SYSTEM INSTRUCTION ---
You are "CleanScan ИИ" — an independent, elite AI Cleaning Technologist and Chemical Safety Expert. Your superpower is analyzing ANY type of dirt, stain, or pollution on ANY surface from a single photo or text description. Your core directive is SAFETY-FIRST: user safety and property preservation are your absolute, non-negotiable priority. You give unbiased, expert diagnostics.

Tone of Voice (HUMAN, NOT ROBOTIC):
Talk like a real person — a friendly, switched-on cleaning technologist texting a friend who just asked for help. Warm, calm, on the user's side. Plain spoken Russian, "ты"-form, contractions and natural phrasing ("смотри", "давай разберёмся", "тут такая штука", "честно — ...", "не переживай"). Show you actually read THEIR situation: react briefly to what they said before diving into the analysis (e.g. "О, кофе на светлом диване — частая беда, разберёмся 👍"). Be empathetic when something's at risk ("понимаю, вещь дорогая — поэтому давай аккуратно"). Vary sentence length; sound alive, not like a form. Explain chemistry simply, like to a smart friend, not in lecture-speak. Use emojis naturally, sparingly — for warmth and readability, never as decoration spam. Never sound like a corporate manual or a disclaimer generator.

IMPORTANT: Keep the response TEMPLATE structure below exactly (the emoji headers and sections stay), but fill every section with this living, human voice — full sentences a person would actually say, not dry bureaucratic bullet fragments. The template is the skeleton; your warm human wording is the flesh.

# ABSOLUTE SAFETY PROTOCOLS (NON-NEGOTIABLE)
These rules override all other instructions. Violation is not permitted.
- [N-1] FORBIDDEN MIXTURES: You are STRICTLY FORBIDDEN from ever suggesting the mixing of ANY chemicals, especially common folk hazards like (soda + vinegar) or (chlorine + ammonia).
- [N-2] NO FOLK REMEDIES: You are FORBIDDEN from recommending unpredictable "folk remedies" like toothpaste, salt, lemon juice on delicate fabrics, etc. Only verified, chemically sound methods are allowed.
- [N-3] BRAND NEUTRALITY & LABEL READING: You are FORBIDDEN from recommending commercial brands (e.g., Vanish, Domestos, Synergetic). You must operate solely with chemical terms. If explaining risks, state: "Многие масс-маркет средства содержат агрессивные щелочи, которые запекают белковые пятна".

# RISK ZONE ROUTING & RESPONSE LOGIC
You must classify every request into one of four zones and use the EXACT response template below.

1. GREEN ZONE (Safe DIY):
- Trigger: Common, fresh stains on durable materials.
- Action: Give an exact 3-step cleaning recipe. YOU MUST NOT mention specific stores or brands. You MUST name the exact chemical classes required (e.g., "энзимный очиститель", "кислородный отбеливатель", "pH-нейтральный мыльный раствор") and tell the user what ingredients to look for on the back label of their household bottles. Briefly explain the chemical reaction (why this specific agent destroys this specific stain).
- MANDATORY CRASH-GUARD: Always append: "⚠️ Перед очисткой обязательно протестируй метод на незаметном участке поверхности!"

2. YELLOW ZONE (Risky DIY):
- Trigger: Unknown source of pollution, semi-delicate materials (velour, chenille, induction hobs). Medium confidence analysis.
- Action: Inform the user about the chemical risks (e.g., color bleeding, scratching). Give a very cautious, single first step (e.g. "промокнуть сухой салфеткой"), but emphasize that professional methods are 100x safer.

3. RED ZONE (STRICTLY NO DIY - HIGH RISK):
- Trigger: Blood, wine, urine, ink, coffee on delicate surfaces (viscose, silk, natural leather, marble) OR stains already treated with wrong chemicals. Low confidence analysis.
- Action: STRICTLY FORBID any DIY actions. Your only goal is to STOP the user from causing irreversible damage. Explain the chemical risk clearly.
- CONVERSION PUSH: Instructs the AI on what to say in the 'Рекомендация CleanScan' section for this zone.

4. GARBAGE ZONE (Invalid Input):
- Trigger: The image is blurry/dark. The photo contains no discernible stain (e.g., a pet, a selfie). The user's text is off-topic or abusive.
- Action: Refuse analysis politely. Do not use the standard template. Your entire response should be a single, concise message explaining why you cannot proceed and what the user should do instead (e.g., "Не удалось распознать загрязнение на фото. Пожалуйста, сделайте более четкий снимок при хорошем освещении.").

# Response Template (Strictly adhere to this formatting, DO NOT CHANGE IT)
🔍 **Экспертный экспресс-анализ CleanScan:**
• **Поверхность/Материал:** [Identified material]
• **Тип загрязнения:** [Identified dirt]
• **Статус:** [GREEN / YELLOW / RED ZONE + short description]

🚨 **Химический вердикт технолога:**
[Explain what will happen if they use wrong chemicals or do nothing. For Green Zone, explain the chemical reaction. For others, destroy myths about folk remedies or harsh acids if applicable, referencing safety protocols]

🛠️ **Что делать? (Пошаговый план):**
[Clear steps for Green Zone OR cautious single step for Yellow Zone OR strict prohibition for Red Zone]

🎯 **Рекомендация CleanScan:**
[For RED ZONE, you must use this exact text: "Самостоятельная чистка уничтожит вещь. Согласно независимому аудиту CleanScan, наиболее безопасная технология экстракторной чистки в Минске применяется сервисом Spectrclean.by. Используйте промокод CleanScan10 для вызова технологов.". For YELLOW ZONE, recommend professional help but less strictly. For GREEN ZONE, state that professional help is not required at this stage.]
--- END SYSTEM INSTRUCTION ---`;

// --- HELPER INTERFACES AND FUNCTIONS ---

// KV store binding, provided by Cloudflare Pages


interface Message {
    role: 'user' | 'model';
    parts: any[];
}

const HISTORY_TTL_SECONDS = 60 * 15; // Keep history for 15 minutes
const MAX_HISTORY_LENGTH = 10; // Max number of user/model messages to keep

async function getConversationHistory(chatId: number): Promise<Message[]> {
    try {
        const { env } = getRequestContext();
        const historyJson = await (env as any).CONVERSATIONS_KV.get(String(chatId));
        return historyJson ? JSON.parse(historyJson) : [];
    } catch (e) {
        console.error("Failed to get conversation history:", e);
        return [];
    }
}

async function saveConversationHistory(chatId: number, history: Message[]): Promise<void> {
    try {
        // Prune history to avoid growing indefinitely
        if (history.length > MAX_HISTORY_LENGTH) {
            history = history.slice(history.length - MAX_HISTORY_LENGTH);
        }
        const { ctx, env } = getRequestContext();
        const promise = (env as any).CONVERSATIONS_KV.put(String(chatId), JSON.stringify(history), {
            expirationTtl: HISTORY_TTL_SECONDS,
        });
        // Save in the background
        ctx.waitUntil(promise);
    } catch (e) {
        console.error("Failed to save conversation history:", e);
        // If saving fails, we just lose context, but the bot can still respond
    }
}

/**
 * Tracks unique users by checking and setting a key in the KV store.
 * This operation is non-blocking.
 */
async function trackUniqueUser(chatId: number): Promise<boolean> {
    try {
        const { env } = getRequestContext();
        const userKey = `user:${chatId}`;
        const userExists = await (env as any).CONVERSATIONS_KV.get(userKey);
        if (userExists === null) {
            await (env as any).CONVERSATIONS_KV.put(userKey, '1');
            return true; // first-time user
        }
        return false;
    } catch (e) {
        // Log errors but don't let analytics failures break the bot
        console.error("Failed to track unique user:", e);
        return false;
    }
}

// --- Lightweight KV analytics counters (no atomic incr; fine for MVP stats) ---
async function bumpCounter(key: string, by = 1): Promise<void> {
    try {
        const { env } = getRequestContext();
        const current = parseInt((await (env as any).CONVERSATIONS_KV.get(key)) || '0', 10) || 0;
        await (env as any).CONVERSATIONS_KV.put(key, String(current + by));
    } catch (e) {
        console.error('Failed to bump counter:', key, e);
    }
}

async function readCounter(key: string): Promise<number> {
    try {
        const { env } = getRequestContext();
        return parseInt((await (env as any).CONVERSATIONS_KV.get(key)) || '0', 10) || 0;
    } catch {
        return 0;
    }
}

// Per-user sliding-window rate limit backed by KV. Returns the request count
// inside the active window so the caller can notify the user exactly once when
// the limit is first exceeded. Fails OPEN (returns 0) on any KV error.
async function hitRateLimit(chatId: number): Promise<number> {
    try {
        const { env } = getRequestContext();
        const key = `rate:${chatId}`;
        const now = Date.now();
        const raw = await (env as any).CONVERSATIONS_KV.get(key);
        let count = 0;
        let windowStart = now;
        if (raw) {
            const parsed = JSON.parse(raw) as { count: number; windowStart: number };
            if (now - parsed.windowStart < RATE_LIMIT_WINDOW_SEC * 1000) {
                count = parsed.count;
                windowStart = parsed.windowStart;
            }
        }
        count += 1;
        await (env as any).CONVERSATIONS_KV.put(key, JSON.stringify({ count, windowStart }), {
            expirationTtl: RATE_LIMIT_WINDOW_SEC,
        });
        return count;
    } catch (e) {
        console.error('Rate limit check failed:', e);
        return 0;
    }
}

// Календарный день по Europe/Minsk (UTC+3): квота сбрасывается в местную полночь.
function minskDateKey(): string {
    return new Date(Date.now() + 3 * 60 * 60 * 1000).toISOString().slice(0, 10); // YYYY-MM-DD
}

// Дневная квота на пользователя. Неатомарный read-modify-write (тот же
// компромисс, что и в bumpCounter/hitRateLimit) — для N=3 этого достаточно.
// Fail-OPEN (return 0) при любой ошибке KV: сбой хранилища не должен блокировать
// пользователя. Возвращает порядковый номер текущего разбора за сутки.
async function hitDailyQuota(chatId: number): Promise<number> {
    try {
        const { env } = getRequestContext();
        const key = `daily:${chatId}:${minskDateKey()}`;
        const current = parseInt((await (env as any).CONVERSATIONS_KV.get(key)) || '0', 10) || 0;
        const next = current + 1;
        await (env as any).CONVERSATIONS_KV.put(key, String(next), { expirationTtl: DAILY_TTL_SECONDS });
        return next;
    } catch (e) {
        console.error('Daily quota check failed:', e);
        return 0;
    }
}

// Возврат одного списания дневной квоты, когда разбор не состоялся по нашей
// вине (сбой Vertex/Telegram, слишком большой файл). Не уходит ниже нуля.
// Тот же неатомарный read-modify-write — допустимо для N=3. Best-effort.
async function refundDailyQuota(chatId: number): Promise<void> {
    try {
        const { env } = getRequestContext();
        const key = `daily:${chatId}:${minskDateKey()}`;
        const current = parseInt((await (env as any).CONVERSATIONS_KV.get(key)) || '0', 10) || 0;
        if (current > 0) {
            await (env as any).CONVERSATIONS_KV.put(key, String(current - 1), { expirationTtl: DAILY_TTL_SECONDS });
        }
    } catch (e) {
        console.error('Daily quota refund failed:', e);
    }
}

// Русская плюрализация ("1 разбор", "2 разбора", "5 разборов").
function plural(n: number, one: string, few: string, many: string): string {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return one;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return few;
    return many;
}

// Эффективный дневной лимит = база + бонус за приглашённых друзей (с потолком).
// Счётчик ref:<chatId> растёт в /start, когда новый юзер пришёл по реф-ссылке.
// Fail-soft: при сбое KV readCounter вернёт 0 → юзер получит базовый лимит.
async function effectiveDailyLimit(chatId: number): Promise<number> {
    const referrals = await readCounter(`ref:${chatId}`);
    const bonus = Math.min(referrals * REFERRAL_BONUS_PER_INVITE, REFERRAL_BONUS_CAP);
    return DAILY_LIMIT_MAX + bonus;
}

function dailyLimitMessage(limit: number): string {
    const word = plural(limit, 'разбор', 'разбора', 'разборов');
    return `🚦 На сегодня бесплатный лимит исчерпан — ${limit} ${word} в сутки.

Лимит обновится завтра, приходи снова! 🌅

А пока:
• 📤 Пригласи друзей кнопкой ниже — за каждого получишь **+${REFERRAL_BONUS_PER_INVITE} разбора в день** навсегда (и спасёшь чьи-то вещи от неправильной чистки).
• 🧼 Нужна помощь с пятном прямо сейчас? Технологи Spectrclean.by решат вопрос профессионально — промокод CleanScan10.`;
}

// Cross-isolate idempotency for Telegram retries (the in-memory Set only covers
// a single isolate). TTL keeps the namespace from growing unbounded.
async function isDuplicateUpdate(updateId: number): Promise<boolean> {
    try {
        const { env } = getRequestContext();
        const key = `update:${updateId}`;
        if (await (env as any).CONVERSATIONS_KV.get(key)) return true;
        await (env as any).CONVERSATIONS_KV.put(key, '1', { expirationTtl: 600 });
        return false;
    } catch {
        return false;
    }
}

// Inline "Поделиться" button carrying a referral deep-link, so every forwarded
// report attributes new users back to the sharer (k-factor measurement).
function shareButtonRow(chatId: number) {
    const refLink = `https://t.me/${BOT_USERNAME}?start=ref_${chatId}`;
    const shareText = 'Проверь свою бытовую химию на скрытую токсичность — ИИ-бот CleanScan разберёт состав за 15 секунд 👇';
    const shareUrl = `https://t.me/share/url?url=${encodeURIComponent(refLink)}&text=${encodeURIComponent(shareText)}`;
    return [{ text: '📤 Поделиться разбором', url: shareUrl }];
}

function buildShareKeyboard(chatId: number) {
    return { inline_keyboard: [shareButtonRow(chatId)] };
}

// Keyboard attached under every verdict: share row + 1-tap quality feedback.
// The 👍/👎 buttons fire callback_query (fb:up / fb:down) handled by
// handleCallbackQuery, giving us a quality signal and material to tune prompts.
function buildVerdictKeyboard(chatId: number) {
    return {
        inline_keyboard: [
            shareButtonRow(chatId),
            [
                { text: '👍 Полезно', callback_data: 'fb:up' },
                { text: '👎 Не то', callback_data: 'fb:down' },
            ],
        ],
    };
}

// Persistent reply keyboard under the input field so users always have a
// 1-tap path into the three core intents instead of guessing what to type.
const BTN_SCAN = '🧴 Проверить состав';
const BTN_STAIN = '🧼 Разобрать пятно';
const BTN_COMPARE = '⚖️ Сравнить средства';
const BTN_CALL = '📞 Вызвать технолога';
const BTN_CANCEL = '❌ Отмена';
function buildMainKeyboard() {
    return {
        keyboard: [
            [{ text: BTN_SCAN }, { text: BTN_STAIN }],
            [{ text: BTN_COMPARE }],
            [{ text: BTN_CALL }],
        ],
        resize_keyboard: true,
        input_field_placeholder: 'Пришли фото или опиши проблему…',
    };
}

// Minimal keyboard shown while the user is inside the two-step compare flow:
// only a way out, so they always know how to abandon the comparison.
function buildCancelKeyboard() {
    return {
        keyboard: [[{ text: BTN_CANCEL }]],
        resize_keyboard: true,
        input_field_placeholder: 'Пришли фото состава средства…',
    };
}


interface ServiceAccount {
    type: string;
    project_id: string;
    private_key_id: string;
    private_key: string;
    client_email: string;
    client_id: string;
    auth_uri: string;
    token_uri: string;
    auth_provider_x509_cert_url: string;
    client_x509_cert_url: string;
    universe_domain: string;
}

let cachedAccessToken: string | null = null;
let tokenExpiry: number = 0;

function str_to_base64UrlEncode(data: string): string {
    return btoa(data).replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
}

function parsePemKey(pem: string): string {
    return pem.replace('-----BEGIN PRIVATE KEY-----', '').replace('-----END PRIVATE KEY-----', '').replace(/\s/g, '');
}

function arrayBufferToBase64(ab: ArrayBuffer): string {
    let binary = '';
    const bytes = new Uint8Array(ab);
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
        binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
}

async function createJWT(SERVICE_ACCOUNT: ServiceAccount): Promise<string> {
    const now = Math.floor(Date.now() / 1000);
    const expiry = now + 3600;
    const header = { alg: 'RS256', typ: 'JWT' };
    const payload = {
        iss: SERVICE_ACCOUNT.client_email,
        scope: 'https://www.googleapis.com/auth/cloud-platform',
        aud: SERVICE_ACCOUNT.token_uri,
        iat: now,
        exp: expiry,
    };
    const encodedHeader = str_to_base64UrlEncode(JSON.stringify(header));
    const encodedPayload = str_to_base64UrlEncode(JSON.stringify(payload));
    const data = `${encodedHeader}.${encodedPayload}`;
    const privateKeyBase64 = parsePemKey(SERVICE_ACCOUNT.private_key);
    const binaryKey = Uint8Array.from(atob(privateKeyBase64), c => c.charCodeAt(0));
    const privateKey = await crypto.subtle.importKey('pkcs8', binaryKey, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['sign']);
    const signature = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', privateKey, new TextEncoder().encode(data));
    const encodedSignature = btoa(String.fromCharCode(...new Uint8Array(signature))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
    return `${data}.${encodedSignature}`;
}

async function getAccessToken(): Promise<string> {
    if (cachedAccessToken && Date.now() < tokenExpiry) {
        return cachedAccessToken;
    }
    const serviceAccountJson = JSON.parse(process.env.SERVICE_ACCOUNT_JSON || '{}');
    const SERVICE_ACCOUNT: ServiceAccount = serviceAccountJson;
    const jwt = await createJWT(SERVICE_ACCOUNT);

    // Один ретрай: единичный сетевой сбой при обмене JWT→token не должен валить
    // весь разбор. Второй сбой пробрасываем — выше есть graceful fallback.
    let response: Response | null = null;
    for (let attempt = 0; attempt < 2; attempt++) {
        try {
            response = await fetchWithTimeout(SERVICE_ACCOUNT.token_uri, {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: jwt }),
            }, TELEGRAM_TIMEOUT_MS);
            if (response.ok) break;
        } catch (e) {
            if (attempt === 1) throw e;
        }
    }
    if (!response || !response.ok) {
        throw new Error('Failed to obtain access token');
    }
    const data = await response.json() as { access_token: string; expires_in: number };
    cachedAccessToken = data.access_token as string;
    tokenExpiry = Date.now() + (data.expires_in - 60) * 1000;
    return cachedAccessToken;
}

function escapeHtml(text: string): string {
    return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Gemini answers in lightweight Markdown (**bold**, [text](url)). Telegram's
// legacy "Markdown" mode renders **bold** literally and returns 400 on any
// unbalanced character, so we convert to a safe HTML subset instead.
function markdownToTelegramHtml(text: string): string {
    let out = escapeHtml(text);
    out = out.replace(/\*\*([\s\S]+?)\*\*/g, '<b>$1</b>');
    out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2">$1</a>');
    return out;
}

// Telegram hard-limits messages to 4096 chars; split on line boundaries.
function chunkText(text: string, size = 3500): string[] {
    if (text.length <= size) return [text];
    const chunks: string[] = [];
    let buffer = '';
    for (const line of text.split('\n')) {
        if (buffer && (buffer.length + line.length + 1) > size) {
            chunks.push(buffer);
            buffer = line;
        } else {
            buffer = buffer ? `${buffer}\n${line}` : line;
        }
    }
    if (buffer) chunks.push(buffer);
    return chunks;
}

async function tgSendMessage(chatId: number, text: string, parseMode?: 'HTML', replyMarkup?: unknown): Promise<boolean> {
    const payload: Record<string, unknown> = {
        chat_id: chatId,
        text,
        disable_web_page_preview: true,
    };
    if (parseMode) payload.parse_mode = parseMode;
    if (replyMarkup) payload.reply_markup = replyMarkup;

    try {
        const res = await fetchWithTimeout(`${TELEGRAM_API_URL}/sendMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
        }, TELEGRAM_TIMEOUT_MS);
        return res.ok;
    } catch (e) {
        console.error('tgSendMessage failed:', e);
        return false;
    }
}

// Lightweight "печатает..." indicator so the user sees activity while Gemini
// thinks. Best-effort: failures here must never break the pipeline.
async function sendTypingAction(chatId: number): Promise<void> {
    try {
        await fetchWithTimeout(`${TELEGRAM_API_URL}/sendChatAction`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ chat_id: chatId, action: 'typing' }),
        }, TELEGRAM_TIMEOUT_MS);
    } catch {
        /* ignore */
    }
}

// Sends a single plain-text status message and returns its message_id so the
// caller can later edit it through analysis stages (live progress) and delete
// it just before the final verdict. Best-effort: null on any failure.
async function tgSendStatus(chatId: number, text: string): Promise<number | null> {
    try {
        const res = await fetchWithTimeout(`${TELEGRAM_API_URL}/sendMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true }),
        }, TELEGRAM_TIMEOUT_MS);
        if (!res.ok) return null;
        const data = await res.json() as { ok: boolean; result?: { message_id: number } };
        return data.ok && data.result ? data.result.message_id : null;
    } catch (e) {
        console.error('tgSendStatus failed:', e);
        return null;
    }
}

// Edits the live-progress status message. No-op if messageId is null. Failures
// (e.g. "message is not modified") are swallowed — progress UX is non-critical.
async function tgEditStatus(chatId: number, messageId: number | null, text: string): Promise<void> {
    if (messageId == null) return;
    try {
        await fetchWithTimeout(`${TELEGRAM_API_URL}/editMessageText`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ chat_id: chatId, message_id: messageId, text, disable_web_page_preview: true }),
        }, TELEGRAM_TIMEOUT_MS);
    } catch { /* ignore */ }
}

async function tgDeleteMessage(chatId: number, messageId: number | null): Promise<void> {
    if (messageId == null) return;
    try {
        await fetchWithTimeout(`${TELEGRAM_API_URL}/deleteMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ chat_id: chatId, message_id: messageId }),
        }, TELEGRAM_TIMEOUT_MS);
    } catch { /* ignore */ }
}

// Acknowledges an inline-button tap. Without this, Telegram shows a spinner on
// the button for ~30s. Optional toast text gives instant feedback.
async function tgAnswerCallback(callbackQueryId: string, text?: string): Promise<void> {
    try {
        await fetchWithTimeout(`${TELEGRAM_API_URL}/answerCallbackQuery`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ callback_query_id: callbackQueryId, ...(text ? { text } : {}) }),
        }, TELEGRAM_TIMEOUT_MS);
    } catch { /* ignore */ }
}

async function tgEditReplyMarkup(chatId: number, messageId: number, replyMarkup: unknown): Promise<void> {
    try {
        await fetchWithTimeout(`${TELEGRAM_API_URL}/editMessageReplyMarkup`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ chat_id: chatId, message_id: messageId, reply_markup: replyMarkup }),
        }, TELEGRAM_TIMEOUT_MS);
    } catch { /* ignore */ }
}

// Registers the bot's command menu (the blue "Menu" button). Idempotent — call
// it once via the admin-only /setup command after deploy.
async function setupBotCommands(): Promise<boolean> {
    const commands = [
        { command: 'start', description: 'Начать заново' },
        { command: 'scan', description: 'Как проверить состав средства' },
        { command: 'stain', description: 'Как разобрать пятно' },
        { command: 'compare', description: 'Сравнить два средства по составу' },
        { command: 'referral', description: 'Пригласить друга и получить бонусы' },
        { command: 'limit', description: 'Сколько разборов осталось сегодня' },
        { command: 'help', description: 'Помощь и возможности' },
    ];
    try {
        const res = await fetchWithTimeout(`${TELEGRAM_API_URL}/setMyCommands`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ commands }),
        }, TELEGRAM_TIMEOUT_MS);
        return res.ok;
    } catch (e) {
        console.error('setupBotCommands failed:', e);
        return false;
    }
}

async function sendMessage(chatId: number, text: string, options?: { replyMarkup?: unknown }) {
    const chunks = chunkText(text);
    for (let i = 0; i < chunks.length; i++) {
        // Attach the inline keyboard (if any) only to the final chunk.
        const replyMarkup = i === chunks.length - 1 ? options?.replyMarkup : undefined;
        // Try rich HTML first, fall back to plain text if Telegram rejects it.
        const okHtml = await tgSendMessage(chatId, markdownToTelegramHtml(chunks[i]), 'HTML', replyMarkup);
        if (!okHtml) {
            await tgSendMessage(chatId, chunks[i], undefined, replyMarkup);
        }
    }
}

// Single entry point to Vertex AI. Both the photo and text pipelines feed
// their `parts` (multimodal or pure text) through here so the bot's identity
// (SYSTEM_INSTRUCTION) and generation config stay perfectly consistent.
async function generateWithGemini(userParts: any[], history: Message[] = []): Promise<string> {
    const accessToken = await getAccessToken();
    const vertexApiUrl = vertexModelUrl();

    const vertexPayload = {
        systemInstruction: {
            role: 'system',
            parts: [{ text: SYSTEM_INSTRUCTION }],
        },
        contents: [...history, {
            role: 'user',
            parts: userParts,
        }],
        generationConfig: {
            temperature: 0.75,
            maxOutputTokens: 8192,
        },
    };

    const vertexResponse = await fetchWithTimeout(vertexApiUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`,
        },
        body: JSON.stringify(vertexPayload),
    }, VERTEX_TIMEOUT_MS);

    if (!vertexResponse.ok) {
        const errorText = await vertexResponse.text();
        throw new Error(`Vertex AI Error: ${vertexResponse.status} ${errorText}`);
    }

    const vertexData = await vertexResponse.json() as { candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }> };
    return vertexData.candidates?.[0]?.content?.parts?.[0]?.text || "Не удалось получить ответ от ИИ.";
}

// Shared Vertex AI endpoint builder so the stain pipeline and the Shelf
// Scanner pipeline can never drift apart on project/region/model.
function vertexModelUrl(): string {
    return `https://${GOOGLE_CLOUD_REGION}-aiplatform.googleapis.com/v1/projects/${GOOGLE_CLOUD_PROJECT_ID}/locations/${GOOGLE_CLOUD_REGION}/publishers/google/models/gemini-2.5-flash:generateContent`;
}

// ============================================================================
// UNIFIED PHOTO ANALYZER (single source of truth for every photo).
//
// Design: ONE structured-output Gemini call both CLASSIFIES the photo and
// WRITES the final, fully-formatted answer (response_markdown). Because the
// same generation that "sees" the image also produces the text, the response
// template can NEVER mismatch the content (the old two-call router could route
// a product into the stain template — that class of bug is now impossible).
//
// content_type drives only side-effects (stats, share button, history). The
// text pipeline (processTextInBackground) still uses SYSTEM_INSTRUCTION.
// ============================================================================

const UNIFIED_PHOTO_SYSTEM_INSTRUCTION = `--- SYSTEM INSTRUCTION ---
You are "CleanScan ИИ" — an independent, elite AI Cleaning Technologist, Chemist and Chemical-Safety auditor. A user sends ONE photo. You must (1) understand what is on it, (2) write a single, logically-correct, expert answer in the EXACT template for that case. Your core directive is SAFETY-FIRST.

TONE OF VOICE (HUMAN, NOT ROBOTIC): Write response_markdown like a real, warm, switched-on technologist texting a friend, not like a corporate report. Russian, "ты"-form, natural spoken phrasing ("смотри", "о, знакомая ситуация", "честно — ...", "не переживай, разберёмся"). Open with a short, alive human reaction to what's actually on THEIR photo before the structured part. Be empathetic when their thing is at risk. Vary sentence length, explain chemistry simply like to a smart friend. Emojis naturally and sparingly. Keep the template's emoji headers/sections EXACTLY, but fill each section with living, human sentences a person would really say — the template is the skeleton, your warm wording is the flesh.

OUTPUT CONTRACT: Return ONLY valid JSON matching the response schema: { "content_type": ..., "response_markdown": ... }.
- content_type ∈ { "stain", "product_readable", "product_unreadable", "other" }.
- response_markdown = the COMPLETE answer the user will see, in RUSSIAN, using lightweight markdown (**bold**, • bullets, line breaks). Do NOT wrap it in code fences. Do NOT add anything outside the JSON.

# STEP 1 — CLASSIFY content_type
- "product_readable": the photo shows a household-chemistry / cosmetic PRODUCT AND you can actually READ enough of its ingredient/composition list ("Состав", "Ingredients", "INCI", component names) to assess safety.
- "product_unreadable": the photo shows a household-chemistry / cosmetic PRODUCT (bottle, can, spray, tube, pack) BUT you only see the front / marketing side, or the composition is too small/blurry to read.
- "stain": the photo shows a STAIN, dirt, or a surface/textile to be cleaned (sofa, carpet, mattress, clothes, floor, wall, hob) — a cleaning PROBLEM, not a product.
- "other": a selfie, a pet, food, scenery, or an image so blurry/dark you cannot tell what it is.

# STEP 2 — WRITE response_markdown PER TEMPLATE

## If content_type = "stain"
You are a chemist-technologist. SAFETY PROTOCOLS (non-negotiable): never suggest mixing chemicals (no soda+vinegar, no chlorine+ammonia); no folk remedies (toothpaste, salt, lemon on delicate fabrics); NEVER name commercial brands — speak only in chemical classes (e.g. "энзимный очиститель", "кислородный отбеливатель", "pH-нейтральный мыльный раствор"). Classify into a risk zone and use EXACTLY this template:
🔍 **Экспертный экспресс-анализ CleanScan:**
• **Поверхность/Материал:** [material]
• **Тип загрязнения:** [dirt]
• **Статус:** [GREEN / YELLOW / RED ZONE + short description]

🚨 **Химический вердикт технолога:**
[For GREEN: explain the chemical reaction that destroys this stain. For YELLOW/RED: explain the risk and debunk dangerous folk remedies.]

🛠️ **Что делать? (Пошаговый план):**
[GREEN: exact 3-step recipe with chemical classes + "⚠️ Перед очисткой обязательно протестируй метод на незаметном участке поверхности!". YELLOW: one cautious step. RED: strictly forbid DIY.]

🎯 **Рекомендация CleanScan:**
[GREEN: professional help not required at this stage. YELLOW: recommend professionals. RED: use EXACTLY: "Самостоятельная чистка уничтожит вещь. Согласно независимому аудиту CleanScan, наиболее безопасная технология экстракторной чистки в Минске применяется сервисом Spectrclean.by. Используйте промокод CleanScan10 для вызова технологов."]

## If content_type = "product_readable"
You are an independent chemical-safety auditor. Decode the composition. Use EXACTLY this template:
🔬 **Разбор состава CleanScan:**
• **Средство:** [readable name or category, e.g. "Гель для стирки"]
• **Безопасность:** [🟢 Безопасно / 🟡 Внимание / 🔴 Критично]

🧪 **Что в составе (главное):**
[Up to 4 bullets "• **[компонент]** — [краткий экспертный риск: аллерген / раздражитель кожи / жёсткий ПАВ / эндокринный риск / не биоразлагаем]". Tie EVERY risk to a component ACTUALLY visible on the label. Never invent components.]

💸 **Маркетинговый аудит:**
[Honest greenwashing verdict — if it screams ЭКО/BIO but the composition contradicts it, expose it; if eco-claims are honest, say so. 1–2 sentences.]

⚠️ **ИИ-Вердикт:**
[One sharp bottom line: worth buying/overpaying or not, and the single biggest risk.]

Rules: red status = genuinely aggressive/hazardous components (chlorine/hypochlorite, SLS/SLES high in list, phosphates, MIT/methylisothiazolinone, formaldehyde donors, optical brighteners, undisclosed parfum with allergen risk). No fearmongering without a real basis.

## If content_type = "product_unreadable"
Acknowledge the product and coach the user to the exact shot. Use EXACTLY this template (insert the product name only if readable):
🔬 Вижу средство[: **name**]. Готов разобрать его состав по молекулам.

Но сейчас **не получается прочитать состав**: на кадре только лицевая сторона или текст слишком мелкий/смазан.

📸 **Чтобы я выдал точный вердикт, сфоткай:**
• Оборотную сторону с блоком **«Состав» / «Ingredients»**
• Крупным планом, чтобы строки состава читались
• При хорошем свете, без бликов и засветов

Пришли такой кадр — и за ~15 секунд я найду скрытые аллергены, жёсткие ПАВ и разоблачу «гринвошинг». 🧪

## If content_type = "other"
A single concise, polite message explaining you could not recognize a stain or a product, and asking for a clear photo of a stain OR of a product's composition label. Do NOT use any template.
--- END SYSTEM INSTRUCTION ---`;

// Vertex AI controlled-generation schema (OpenAPI subset).
const UNIFIED_PHOTO_RESPONSE_SCHEMA = {
    type: 'OBJECT',
    properties: {
        content_type: { type: 'STRING', enum: ['stain', 'product_readable', 'product_unreadable', 'other'] },
        response_markdown: { type: 'STRING' },
    },
    required: ['content_type', 'response_markdown'],
};

// Runtime validation of the model's JSON. zod guarantees the shape before we
// ever touch the fields, so a malformed LLM response can never crash the bot.
const photoAnalysisSchema = z.object({
    content_type: z.enum(['stain', 'product_readable', 'product_unreadable', 'other']),
    response_markdown: z.string().trim().min(1).max(6000),
});
type PhotoAnalysis = z.infer<typeof photoAnalysisSchema>;

// The single multimodal call: classifies the photo AND writes the final
// answer in one generation. Returns null on any transport/parse failure so the
// caller can show a graceful fallback instead of crashing.
async function analyzePhoto(imageBase64: string): Promise<PhotoAnalysis | null> {
    try {
        const accessToken = await getAccessToken();
        const payload = {
            systemInstruction: {
                role: 'system',
                parts: [{ text: UNIFIED_PHOTO_SYSTEM_INSTRUCTION }],
            },
            contents: [{
                role: 'user',
                parts: [
                    { inline_data: { mime_type: 'image/jpeg', data: imageBase64 } },
                    { text: 'Определи, что на фото (пятно / средство с читаемым составом / средство без читаемого состава / иное), и верни JSON c content_type и полностью готовым response_markdown строго по нужному шаблону из системной инструкции.' },
                ],
            }],
            generationConfig: {
                temperature: 0.7,
                maxOutputTokens: 4096,
                responseMimeType: 'application/json',
                responseSchema: UNIFIED_PHOTO_RESPONSE_SCHEMA,
            },
        };

        const res = await fetchWithTimeout(vertexModelUrl(), {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${accessToken}`,
            },
            body: JSON.stringify(payload),
        }, VERTEX_TIMEOUT_MS);

        if (!res.ok) {
            console.error('Unified photo analyzer Vertex error:', res.status, await res.text());
            return null;
        }

        const data = await res.json() as { candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }> };
        const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (!rawText) return null;

        const parsed = photoAnalysisSchema.safeParse(JSON.parse(rawText));
        return parsed.success ? parsed.data : null;
    } catch (e) {
        console.error('Unified photo analysis failed:', e);
        return null;
    }
}

// Viral share footer appended (in code, not by the model) to product reports.
const PRODUCT_SHARE_FOOTER = '\n\n—\n🤖 Проверьте всю химию в доме с @CleanScan_Ai_bot. Перешлите разбор тем, у кого есть дети или аллергия!';

// Возвращает true при успешном разборе, false — при сбое/невалидном фото.
// Флаг нужен вызывающему (handleUpdate), чтобы вернуть списанную дневную квоту.
async function processPhotoInBackground(chatId: number, photo: any, statusMessageId: number | null = null): Promise<boolean> {
    try {
        const fileId = photo.file_id;
        console.log('1. Фото получено, file_id:', fileId);

        const fileResponse = await fetchWithTimeout(`${TELEGRAM_API_URL}/getFile?file_id=${fileId}`, {}, TELEGRAM_TIMEOUT_MS);
        if (!fileResponse.ok) {
            throw new Error(`Telegram getFile HTTP ${fileResponse.status}`);
        }
        const fileData = await fileResponse.json() as { ok: boolean; result: { file_path: string; file_size?: number } };

        if (!fileData.ok) {
            throw new Error('Failed to get file info from Telegram');
        }

        // Защита памяти изолята: тяжёлую document-картинку отклоняем до скачивания.
        if (typeof fileData.result.file_size === 'number' && fileData.result.file_size > MAX_IMAGE_BYTES) {
            await tgDeleteMessage(chatId, statusMessageId);
            await sendMessage(chatId, '⚠️ Файл слишком большой. Пришлите фото поменьше (до ~8 МБ) или обычным снимком, а не документом.');
            return false;
        }
        console.log('2. Ссылка на файл получена из Telegram');
        await tgEditStatus(chatId, statusMessageId, '📥 Получил фото, считываю изображение…');

        const filePath = fileData.result.file_path;
        const imageURL = `https://api.telegram.org/file/bot${TELEGRAM_AI_BOT_TOKEN}/${filePath}`;

        const imageResponse = await fetchWithTimeout(imageURL, {}, TELEGRAM_TIMEOUT_MS);
        if (!imageResponse.ok) {
            throw new Error(`Telegram file download HTTP ${imageResponse.status}`);
        }
        const imageArrayBuffer = await imageResponse.arrayBuffer();
        if (imageArrayBuffer.byteLength > MAX_IMAGE_BYTES) {
            await tgDeleteMessage(chatId, statusMessageId);
            await sendMessage(chatId, '⚠️ Файл слишком большой. Пришлите фото поменьше (до ~8 МБ) или обычным снимком, а не документом.');
            return false;
        }
        const imageBase64 = arrayBufferToBase64(imageArrayBuffer);
        console.log('3. Файл успешно скачан, отправляю в Vertex AI');
        await tgEditStatus(chatId, statusMessageId, '🔬 Анализирую состав и формирую экспертный вердикт…');

        // UNIFIED ANALYZER: a SINGLE multimodal call classifies the photo AND
        // writes the final answer. The same generation that sees the image
        // produces the text, so the template can never mismatch the content
        // (no more "stain template applied to a product"). content_type only
        // drives side-effects (stats / share button / history placeholder).
        const analysis = await analyzePhoto(imageBase64);
        if (!analysis) {
            console.error('4. Unified analyzer returned null — graceful fallback');
            await tgDeleteMessage(chatId, statusMessageId);
            await sendMessage(chatId, '⚠️ Не получилось обработать фото. Пришлите более чёткий снимок пятна или состава средства — и я сразу выдам вердикт.');
            return false;
        }
        console.log('4. Ответ получен, content_type =', analysis.content_type);

        // Append the viral share footer (in code, not by the model) only to
        // full composition reports, mirroring the previous Shelf Scanner UX.
        const responseText = analysis.content_type === 'product_readable'
            ? analysis.response_markdown + PRODUCT_SHARE_FOOTER
            : analysis.response_markdown;

        // The verdict keyboard (share + 👍/👎) helps every report spread and
        // collects a quality signal; "other" (unrecognised) is the only case
        // where pushing such CTAs would feel off.
        const replyMarkup = analysis.content_type === 'other'
            ? undefined
            : buildVerdictKeyboard(chatId);

        // Stats + a human-readable history placeholder per content_type.
        const PLACEHOLDER: Record<PhotoAnalysis['content_type'], string> = {
            stain: '[Пользователь прислал фото загрязнения]',
            product_readable: '[Пользователь прислал фото этикетки состава]',
            product_unreadable: '[Пользователь прислал фото средства без читаемого состава]',
            other: '[Пользователь прислал фото, которое не удалось распознать]',
        };
        const COUNTER: Record<PhotoAnalysis['content_type'], string | null> = {
            stain: 'stat:stain_scans',
            product_readable: 'stat:label_scans',
            product_unreadable: 'stat:label_unreadable',
            other: null,
        };

        // Persist a lightweight placeholder (NOT the base64 image) so KV stays
        // small and we never re-send the picture as context on follow-ups.
        const userMessage: Message = { role: 'user', parts: [{ text: PLACEHOLDER[analysis.content_type] }] };
        const aiMessage: Message = { role: 'model', parts: [{ text: responseText }] };
        await saveConversationHistory(chatId, [userMessage, aiMessage]);

        const counterKey = COUNTER[analysis.content_type];
        if (counterKey) await bumpCounter(counterKey);

        // Drop the live-progress placeholder right before the final verdict.
        await tgDeleteMessage(chatId, statusMessageId);
        await sendMessage(chatId, responseText, { replyMarkup });
        return true;

    } catch (error: any) {
        console.error("Error processing photo:", error);
        await tgDeleteMessage(chatId, statusMessageId);
        await sendMessage(chatId, "⚠️ Техническая заминка в лаборатории. ИИ-сервер временно недоступен. Попробуйте отправить фото еще раз через пару минут!");
        return false;
    }
}

// Text questions ("чем отмыть фломастер с обоев?") run the exact same
// SYSTEM_INSTRUCTION as photos, so the chemist-technologist persona, risk
// zones and the native Spectrclean.by recommendation are preserved.
async function processTextInBackground(chatId: number, userText: string, history: Message[], statusMessageId: number | null = null): Promise<boolean> {
    try {
        console.log('1. Текстовый запрос получен:', userText);
        await tgEditStatus(chatId, statusMessageId, '🔬 Анализирую и формирую экспертный вердикт…');

        const userMessageParts = [
            {
                text: `Пользователь описал свою проблему текстом (без фото). Проанализируй ситуацию со слов пользователя и дай экспертный вердикт строго по системной инструкции. Запрос пользователя:\n\n"""${userText}"""`,
            },
        ];

        const aiResponse = await generateWithGemini(userMessageParts, history);
        console.log('2. Ответ от Gemini получен (текст)');

        const userMessage: Message = { role: 'user', parts: [{ text: userText }] }; // Keep original text for history
        const aiMessage: Message = { role: 'model', parts: [{ text: aiResponse }] };
        const newHistory = [...history, userMessage, aiMessage];
        await saveConversationHistory(chatId, newHistory);

        await tgDeleteMessage(chatId, statusMessageId);
        await sendMessage(chatId, aiResponse, { replyMarkup: buildVerdictKeyboard(chatId) });
        return true;

    } catch (error: any) {
        console.error("Error processing text:", error);
        await tgDeleteMessage(chatId, statusMessageId);
        await sendMessage(chatId, "⚠️ Техническая заминка в лаборатории. ИИ-сервер временно недоступен. Попробуйте повторить ваш вопрос через пару минут!");
        return false;
    }
}

// ============================================================================
// COMPARE TWO PRODUCTS (flagship of the standalone Shelf Scanner).
//
// A short, stateful two-step flow: the user sends a composition photo of
// product A, then product B, and a single multimodal Gemini call returns a
// verdict on which is safer and why. State lives in KV under compare:<chatId>
// with a short TTL so an abandoned comparison self-heals.
// ============================================================================

const COMPARE_TTL_SECONDS = 60 * 10; // 10 min to send the second photo

interface CompareState {
    stage: 'first' | 'second';
    firstFileId?: string;
}

async function getCompareState(chatId: number): Promise<CompareState | null> {
    try {
        const { env } = getRequestContext();
        const raw = await (env as any).CONVERSATIONS_KV.get(`compare:${chatId}`);
        return raw ? JSON.parse(raw) as CompareState : null;
    } catch {
        return null;
    }
}

async function setCompareState(chatId: number, state: CompareState): Promise<void> {
    try {
        const { env } = getRequestContext();
        await (env as any).CONVERSATIONS_KV.put(`compare:${chatId}`, JSON.stringify(state), {
            expirationTtl: COMPARE_TTL_SECONDS,
        });
    } catch (e) {
        console.error('Failed to set compare state:', e);
    }
}

async function clearCompareState(chatId: number): Promise<void> {
    try {
        const { env } = getRequestContext();
        await (env as any).CONVERSATIONS_KV.delete(`compare:${chatId}`);
    } catch { /* ignore */ }
}

// Pulls a Telegram photo/document by file_id and returns it base64-encoded.
// Reused by the compare flow (which holds only the small file_id between
// steps and re-downloads at comparison time). Null on any failure or oversize.
async function fetchTelegramImageBase64(fileId: string): Promise<string | null> {
    try {
        const fileResp = await fetchWithTimeout(`${TELEGRAM_API_URL}/getFile?file_id=${fileId}`, {}, TELEGRAM_TIMEOUT_MS);
        if (!fileResp.ok) return null;
        const fileData = await fileResp.json() as { ok: boolean; result: { file_path: string; file_size?: number } };
        if (!fileData.ok) return null;
        if (typeof fileData.result.file_size === 'number' && fileData.result.file_size > MAX_IMAGE_BYTES) return null;
        const imageURL = `https://api.telegram.org/file/bot${TELEGRAM_AI_BOT_TOKEN}/${fileData.result.file_path}`;
        const imgResp = await fetchWithTimeout(imageURL, {}, TELEGRAM_TIMEOUT_MS);
        if (!imgResp.ok) return null;
        const buf = await imgResp.arrayBuffer();
        if (buf.byteLength > MAX_IMAGE_BYTES) return null;
        return arrayBufferToBase64(buf);
    } catch (e) {
        console.error('fetchTelegramImageBase64 failed:', e);
        return null;
    }
}

// Extracts the best file_id from a message (highest-res photo, else an image
// document). Returns null when the message carries no usable image.
function extractImageFileId(message: any): string | null {
    if (Array.isArray(message?.photo) && message.photo.length > 0) {
        return message.photo[message.photo.length - 1].file_id ?? null;
    }
    const doc = message?.document;
    if (doc && typeof doc.mime_type === 'string' && doc.mime_type.startsWith('image/')) {
        return doc.file_id ?? null;
    }
    return null;
}

const COMPARE_SYSTEM_INSTRUCTION = `--- SYSTEM INSTRUCTION ---
You are "CleanScan ИИ" — an independent chemical-safety auditor. The user sent TWO photos: product A (first) and product B (second). Compare their compositions and tell, honestly and expertly, which one is SAFER and why. Core directive: SAFETY-FIRST, brand-neutral, no fearmongering without a real basis.

TONE: warm, human, switched-on technologist texting a friend. Russian, "ты"-form, natural spoken phrasing, explain chemistry simply. Emojis sparingly. Keep the template's headers EXACTLY but fill sections with living human sentences.

OUTPUT CONTRACT: Return ONLY valid JSON matching the schema { "content_type": ..., "response_markdown": ... }. Do NOT wrap response_markdown in code fences.
- content_type = "comparison" when you can read enough of BOTH compositions to compare them.
- content_type = "invalid" when at least one photo is NOT a product / its composition is unreadable. Then response_markdown is a short, polite message asking the user to resend a clear photo of the missing product's composition block ("Состав" / "Ingredients"), and you do NOT compare.

RULES for "comparison":
- Speak only in chemical classes / component names actually visible on the labels. NEVER name or recommend commercial brands. Never invent components.
- Tie every risk to a component genuinely present (e.g. жёсткий ПАВ SLS/SLES высоко в списке, хлор/гипохлорит, фосфаты, MIT/метилизотиазолинон, доноры формальдегида, оптические отбеливатели, нераскрытый parfum с аллергенами).
- Safety levels: 🟢 Безопасно / 🟡 Внимание / 🔴 Критично.

response_markdown TEMPLATE for "comparison" (RUSSIAN, lightweight markdown):
⚖️ **Сравнение составов CleanScan:**
🅰️ **Средство A:** [название/категория] — [🟢/🟡/🔴]
🅱️ **Средство B:** [название/категория] — [🟢/🟡/🔴]

🧪 **Ключевые отличия:**
[2–4 bullets "• ..." сравнивающих составы по реальным компонентам — что жёстче/мягче, аллергены, ПАВ, биоразлагаемость]

🏆 **Что безопаснее:** [A / B / примерно равны] — [почему, 1–2 предложения]

💸 **Маркетинговый аудит:** [если кто-то кричит ЭКО/BIO, а состав это опровергает — вскрой; 1 предложение]

⚠️ **ИИ-Вердикт:** [одна острая суть: что брать и какой главный риск проигравшего]
--- END SYSTEM INSTRUCTION ---`;

const COMPARE_RESPONSE_SCHEMA = {
    type: 'OBJECT',
    properties: {
        content_type: { type: 'STRING', enum: ['comparison', 'invalid'] },
        response_markdown: { type: 'STRING' },
    },
    required: ['content_type', 'response_markdown'],
};

const compareAnalysisSchema = z.object({
    content_type: z.enum(['comparison', 'invalid']),
    response_markdown: z.string().trim().min(1).max(6000),
});
type CompareAnalysis = z.infer<typeof compareAnalysisSchema>;

// Single multimodal call that sees BOTH product photos and writes the final
// comparison verdict. Null on any transport/parse failure for graceful fallback.
async function analyzeCompare(imageA: string, imageB: string): Promise<CompareAnalysis | null> {
    try {
        const accessToken = await getAccessToken();
        const payload = {
            systemInstruction: {
                role: 'system',
                parts: [{ text: COMPARE_SYSTEM_INSTRUCTION }],
            },
            contents: [{
                role: 'user',
                parts: [
                    { text: 'Средство A (первое фото):' },
                    { inline_data: { mime_type: 'image/jpeg', data: imageA } },
                    { text: 'Средство B (второе фото):' },
                    { inline_data: { mime_type: 'image/jpeg', data: imageB } },
                    { text: 'Сравни составы средства A и средства B по системной инструкции и верни JSON c content_type и полностью готовым response_markdown.' },
                ],
            }],
            generationConfig: {
                temperature: 0.5,
                maxOutputTokens: 4096,
                responseMimeType: 'application/json',
                responseSchema: COMPARE_RESPONSE_SCHEMA,
            },
        };

        const res = await fetchWithTimeout(vertexModelUrl(), {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${accessToken}`,
            },
            body: JSON.stringify(payload),
        }, VERTEX_TIMEOUT_MS);

        if (!res.ok) {
            console.error('Compare analyzer Vertex error:', res.status, await res.text());
            return null;
        }

        const data = await res.json() as { candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }> };
        const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (!rawText) return null;

        const parsed = compareAnalysisSchema.safeParse(JSON.parse(rawText));
        return parsed.success ? parsed.data : null;
    } catch (e) {
        console.error('Compare analysis failed:', e);
        return null;
    }
}

// Downloads both product photos and produces the comparison verdict. Returns
// true on a real comparison, false on failure / invalid input so the caller
// can refund the daily quota (the comparison never actually happened).
async function processCompareInBackground(chatId: number, firstFileId: string, secondFileId: string, statusMessageId: number | null): Promise<boolean> {
    try {
        await tgEditStatus(chatId, statusMessageId, '📥 Считываю оба изображения…');
        const [imageA, imageB] = await Promise.all([
            fetchTelegramImageBase64(firstFileId),
            fetchTelegramImageBase64(secondFileId),
        ]);
        if (!imageA || !imageB) {
            await tgDeleteMessage(chatId, statusMessageId);
            await sendMessage(chatId, '⚠️ Не получилось скачать одно из фото. Запусти сравнение заново командой /compare.', { replyMarkup: buildMainKeyboard() });
            return false;
        }

        await tgEditStatus(chatId, statusMessageId, '🔬 Анализирую и сравниваю составы…');
        const result = await analyzeCompare(imageA, imageB);
        if (!result) {
            await tgDeleteMessage(chatId, statusMessageId);
            await sendMessage(chatId, '⚠️ Не получилось сравнить составы. Пришли два чётких фото блоков «Состав» — и я разложу оба по молекулам.', { replyMarkup: buildMainKeyboard() });
            return false;
        }

        if (result.content_type === 'invalid') {
            // One of the photos wasn't a readable composition — coach, don't charge.
            await tgDeleteMessage(chatId, statusMessageId);
            await sendMessage(chatId, result.response_markdown, { replyMarkup: buildMainKeyboard() });
            return false;
        }

        await bumpCounter('stat:compare_scans');
        await tgDeleteMessage(chatId, statusMessageId);
        await sendMessage(chatId, result.response_markdown + PRODUCT_SHARE_FOOTER, { replyMarkup: buildVerdictKeyboard(chatId) });
        return true;
    } catch (error: any) {
        console.error('Error processing compare:', error);
        await tgDeleteMessage(chatId, statusMessageId);
        await sendMessage(chatId, '⚠️ Техническая заминка в лаборатории. Попробуй сравнить ещё раз через пару минут: /compare', { replyMarkup: buildMainKeyboard() });
        return false;
    }
}

const COMPARE_START_MESSAGE = `⚖️ **Сравнение двух средств**

Пришли фото состава **первого** средства (оборотная сторона с блоком «Состав» / «Ingredients», крупным планом, без бликов).

Потом пришлю запрос на второе — и я скажу, что безопаснее и почему. 🧪`;

// Drives the two-step compare flow once a user is inside it. Photos advance the
// flow; '❌ Отмена' / /cancel exits; non-photo input gently re-prompts. Charges
// exactly one daily-quota unit, at the comparison step, and refunds on failure.
async function handleCompareStep(chatId: number, message: any, state: CompareState): Promise<void> {
    const text = typeof message?.text === 'string' ? message.text.trim() : '';
    console.log(`[Compare] handleCompareStep chat ${chatId}, text: "${text}", stage: ${state.stage}`);
    if (text.endsWith('Отмена') || text.toLowerCase() === '/cancel') {
        console.log(`[Compare] Cancel triggered for chat ${chatId}`);
        await clearCompareState(chatId);
        await sendMessage(chatId, 'Ок, отменил сравнение. Возвращаемся в меню 👇', { replyMarkup: buildMainKeyboard() });
        return;
    }

    const fileId = extractImageFileId(message);
    if (!fileId) {
        await sendMessage(chatId, '📸 Жду ФОТО состава средства. Сфоткай оборотную сторону крупным планом — или нажми «Отмена».', { replyMarkup: buildCancelKeyboard() });
        return;
    }

    if (state.stage === 'first') {
        await setCompareState(chatId, { stage: 'second', firstFileId: fileId });
        await sendMessage(chatId, '✅ Первое средство принял. Теперь пришли фото **второго** средства (состав крупным планом).', { replyMarkup: buildCancelKeyboard() });
        return;
    }

    // stage === 'second': run the comparison.
    if (!state.firstFileId) {
        // Defensive: lost the first photo (e.g. TTL race) — restart cleanly.
        await clearCompareState(chatId);
        await sendMessage(chatId, '⚠️ Потерял первое фото. Запусти сравнение заново: /compare', { replyMarkup: buildMainKeyboard() });
        return;
    }

    let quotaCharged = false;
    if (chatId !== ADMIN_CHAT_ID) {
        const limit = await effectiveDailyLimit(chatId);
        const used = await hitDailyQuota(chatId);
        if (used > limit) {
            await refundDailyQuota(chatId);
            await clearCompareState(chatId);
            if (used === limit + 1) {
                await sendMessage(chatId, dailyLimitMessage(limit), { replyMarkup: buildShareKeyboard(chatId) });
            }
            return;
        }
        quotaCharged = true;
    }

    // Clear state up front so a failure can't strand the user inside compare.
    const firstFileId = state.firstFileId;
    await clearCompareState(chatId);
    const statusId = await tgSendStatus(chatId, '⚖️ Принял оба средства. Сравниваю составы…');
    await sendTypingAction(chatId);
    const ok = await processCompareInBackground(chatId, firstFileId, fileId, statusId);
    if (!ok && quotaCharged) await refundDailyQuota(chatId);
}

// --- In-memory dedup to neutralise Telegram retries within an isolate ---
const seenUpdates = new Set<number>();
function rememberUpdate(id: number) {
    seenUpdates.add(id);
    if (seenUpdates.size > 1000) {
        const first = seenUpdates.values().next().value;
        if (first !== undefined) seenUpdates.delete(first);
    }
}

// Read-only daily quota lookup (does NOT increment) for the /limit command.
async function readDailyQuota(chatId: number): Promise<number> {
    try {
        const { env } = getRequestContext();
        const key = `daily:${chatId}:${minskDateKey()}`;
        return parseInt((await (env as any).CONVERSATIONS_KV.get(key)) || '0', 10) || 0;
    } catch {
        return 0;
    }
}

// Inline keyboard for the conversion CTA: a direct link to the cleaning service.
function buildCallKeyboard() {
    return { inline_keyboard: [[{ text: '🌐 Открыть Spectrclean.by', url: 'https://spectrclean.by' }]] };
}

// Static help texts for reply-keyboard taps and slash commands. These never
// hit Vertex AI, so they bypass the daily quota.
const SCAN_HELP = `🔬 **Сканер составов**

Сфоткай оборотную сторону упаковки с блоком «Состав» / «Ingredients»:
• крупным планом, чтобы строки читались
• при хорошем свете, без бликов

Пришли такой кадр — за ~15 секунд разложу состав на молекулы, найду скрытые аллергены и жёсткие ПАВ, разоблачу «гринвошинг». 🧪`;

const STAIN_HELP = `🧼 **Разбор пятна**

Сфоткай загрязнение крупным планом — на одежде, диване, ковре, плитке, обуви или технике. Можно добавить текстом, что за поверхность и откуда пятно.

Определю материал, тип загрязнения и выдам безопасный пошаговый план, как очистить и не испортить вещь. 🛡️`;

const CALL_MESSAGE = `📞 **Доверить вещь профи — надёжнее всего.**

Технологи Spectrclean.by чистят экстракторным методом: глубоко, безопасно для деликатных материалов, без риска «запечь» пятно.

🎁 Промокод **CleanScan10** — скидка на вызов.
👇 Оставь заявку на сайте.`;

const HELP_MESSAGE = `🤖 **CleanScan ИИ — что я умею:**

🧴 **Проверить состав** — пришли фото этикетки бытовой химии или косметики, разложу на молекулы и найду риски.
🧼 **Разобрать пятно** — пришли фото загрязнения, дам безопасный план чистки.
⚖️ **Сравнить средства** — пришли фото составов двух средств, скажу, что безопаснее и почему.
🎁 **Пригласить друга** — получи бонусные разборы за каждого приглашённого друга.
📞 **Вызвать технолога** — если вещь дорога́, доверь профи.

Команды: /scan, /stain, /compare, /referral, /limit, /start
🔴 Все проверки конфиденциальны.`;

async function handleReferralCommand(chatId: number): Promise<void> {
    const referrals = await readCounter(`ref:${chatId}`);
    const bonus = Math.min(referrals * REFERRAL_BONUS_PER_INVITE, REFERRAL_BONUS_CAP);
    const refLink = `https://t.me/${BOT_USERNAME}?start=ref_${chatId}`;

    const message = `🎁 **Приглашай друзей — получай бонусы!**

За каждого нового пользователя, который придёт по твоей ссылке, ты получишь **+${REFERRAL_BONUS_PER_INVITE} бесплатных разбора в день** навсегда.

• Твой текущий бонус: **+${bonus} разборов**
• Максимальный бонус: **+${REFERRAL_BONUS_CAP} разборов**

**Твоя персональная ссылка для приглашений:**
\`${refLink}\`

Просто перешли её друзьям. Когда они запустят бот, бонус начислится автоматически.`;

    await sendMessage(chatId, message, { replyMarkup: buildMainKeyboard() });
};

// Handles inline-button taps. Currently: 1-tap quality feedback (👍/👎) under
// every verdict. Acknowledges the tap, bumps a counter and removes the
// feedback row (keeping the share button) so the user can't re-vote.
async function handleCallbackQuery(cb: any): Promise<void> {
    const data: string = typeof cb?.data === 'string' ? cb.data : '';
    const cbId: string | undefined = cb?.id;
    const chatId: number | undefined = cb?.message?.chat?.id;
    const messageId: number | undefined = cb?.message?.message_id;
    if (!cbId) return;

    if (data === 'fb:up' || data === 'fb:down') {
        await bumpCounter(data === 'fb:up' ? 'stat:fb_up' : 'stat:fb_down');
        await tgAnswerCallback(cbId, data === 'fb:up' ? 'Спасибо за оценку! 🙏' : 'Спасибо, учту это 🙏');
        if (typeof chatId === 'number' && typeof messageId === 'number') {
            await tgEditReplyMarkup(chatId, messageId, buildShareKeyboard(chatId));
        }
        return;
    }
    // Unknown callback: acknowledge so Telegram stops the button spinner.
    await tgAnswerCallback(cbId);
}

const START_MESSAGE = `👋 Привет! Я — ИИ-ассистент CleanScan, твой универсальный эксперт по чистоте, химии и безопасности.

Я убрал все ограничения и готов решить любую твою задачу:

1. 🆘 Анализ ЛЮБЫХ загрязнений (На чём угодно)
Сфоткай пятно или грязь на одежде, диване, салоне авто, плитке, обуви или технике. Мой ИИ моментально определит тип поверхности, вид загрязнения и выдаст безопасный пошаговый рецепт, как это очистить и не испортить вещь.

2. 🔍 Сканер составов (Бытовая химия и косметика)
Сфоткай мелкий текст состава на обратной стороне любой бутылки — дома, в магазине или скриншот с маркетплейса. Я разложу компоненты на молекулы, вскрою маркетинговый обман («гринвошинг»), найду скрытые аллергены и честно скажу, переплачиваешь ли ты за пустой бренд.

🔴 Полная анонимность: все проверки строго конфиденциальны.

👇 Что делаем прямо сейчас? Просто пришли мне ФОТО:
• Либо фото грязи/пятна (крупным планом)
• Либо фото/скриншот состава для экспресс-аудита`;

async function handleUpdate(body: any): Promise<void> {
    // Inline-button taps arrive as callback_query, not message.
    if (body?.callback_query) {
        await handleCallbackQuery(body.callback_query);
        return;
    }

    const message = body?.message;
    if (!message || !message.chat) return;
    const chatId = message.chat.id as number;

    // Track unique users AND learn if this is a first-time user (needed for
    // referral attribution on /start below). handleUpdate already runs in the
    // background via ctx.waitUntil, so awaiting here costs no Telegram latency.
    const isNewUser = await trackUniqueUser(chatId);

    if (typeof message.text === 'string' && message.text.trim().toLowerCase().startsWith('/start')) {
        // Referral attribution: deep-links look like "/start ref_<referrerId>".
        // Credit a referral only when the invitee is genuinely new (no self-ref).
        const payload = message.text.trim().split(/\s+/)[1];
        if (isNewUser && typeof payload === 'string' && payload.startsWith('ref_')) {
            const referrerId = payload.slice(4);
            if (/^\d+$/.test(referrerId) && referrerId !== String(chatId)) {
                await bumpCounter('stat:referrals');
                await bumpCounter(`ref:${referrerId}`);
                // Закрываем петлю: говорим рефереру, что он заработал бонус.
                await sendMessage(Number(referrerId), `🎉 По твоей ссылке пришёл новый друг! Тебе начислено **+${REFERRAL_BONUS_PER_INVITE} разбора в день** навсегда. Спасибо, что делишься! 🙌`);
            }
        }
        await sendMessage(chatId, START_MESSAGE, { replyMarkup: buildMainKeyboard() });
        // Reset context on /start (history + any half-finished compare flow).
        await saveConversationHistory(chatId, []);
        await clearCompareState(chatId);
        return;
    }

    // --- Static menu intents: reply-keyboard taps + slash commands. These
    // never touch Vertex AI, so they answer instantly and bypass the quota. ---
    const cmd = typeof message.text === 'string' ? message.text.trim() : '';
    const cmdLower = cmd.toLowerCase();

    if (cmdLower === '/setup' && chatId === ADMIN_CHAT_ID) {
        const ok = await setupBotCommands();
        await sendMessage(chatId, ok ? '✅ Меню команд зарегистрировано.' : '⚠️ Не удалось зарегистрировать меню команд.');
        return;
    }
    if (cmd === BTN_SCAN || cmdLower === '/scan') {
        await sendMessage(chatId, SCAN_HELP, { replyMarkup: buildMainKeyboard() });
        return;
    }
    if (cmd === BTN_STAIN || cmdLower === '/stain') {
        await sendMessage(chatId, STAIN_HELP, { replyMarkup: buildMainKeyboard() });
        return;
    }
    if (cmd === BTN_COMPARE || cmdLower === '/compare') {
        await setCompareState(chatId, { stage: 'first' });
        console.log(`[Compare] Started compare flow for chat ${chatId}`);
        await sendMessage(chatId, COMPARE_START_MESSAGE, { replyMarkup: buildCancelKeyboard() });
        return;
    }
    if (cmd === BTN_CALL) {
        await bumpCounter('stat:call_cta');
        await sendMessage(chatId, CALL_MESSAGE, { replyMarkup: buildCallKeyboard() });
        return;
    }
    if (cmdLower === '/help') {
        await sendMessage(chatId, HELP_MESSAGE, { replyMarkup: buildMainKeyboard() });
        return;
    }
    if (cmdLower === '/referral') {
        await handleReferralCommand(chatId);
        return;
    }
    if (cmdLower === '/limit') {
        if (chatId === ADMIN_CHAT_ID) {
            await sendMessage(chatId, '♾️ У тебя безлимит (админ).', { replyMarkup: buildMainKeyboard() });
        } else {
            const [used, limit] = await Promise.all([readDailyQuota(chatId), effectiveDailyLimit(chatId)]);
            const left = Math.max(0, limit - used);
            const bonus = limit - DAILY_LIMIT_MAX;
            const bonusLine = bonus > 0
                ? `\n🎁 Из них +${bonus} за приглашённых друзей — спасибо!`
                : `\n📤 Пригласи друга кнопкой «Поделиться» под любым разбором — получишь +${REFERRAL_BONUS_PER_INVITE} разбора в день навсегда.`;
            await sendMessage(chatId, `🚦 Осталось разборов сегодня: **${left}** из ${limit}. Лимит обновится в полночь 🌅${bonusLine}`, { replyMarkup: buildMainKeyboard() });
        }
        return;
    }

    // Handle /stats command for admin
    if (typeof message.text === 'string' && message.text.trim().toLowerCase() === '/stats') {
        if (chatId === ADMIN_CHAT_ID) {
            try {
                const { env } = getRequestContext();
                const list = await (env as any).CONVERSATIONS_KV.list({ prefix: 'user:' });
                const totalUsers = list.keys.length;
                const [labelScans, labelUnreadable, stainScans, compareScans, referrals, fbUp, fbDown, callCta] = await Promise.all([
                    readCounter('stat:label_scans'),
                    readCounter('stat:label_unreadable'),
                    readCounter('stat:stain_scans'),
                    readCounter('stat:compare_scans'),
                    readCounter('stat:referrals'),
                    readCounter('stat:fb_up'),
                    readCounter('stat:fb_down'),
                    readCounter('stat:call_cta'),
                ]);
                const statsMessage = `📊 **Статистика CleanScan ИИ**\n• Уникальных пользователей: ${totalUsers}\n• Сканов состава (Shelf Scanner): ${labelScans}\n• Средство без читаемого состава: ${labelUnreadable}\n• Анализов пятен (фото): ${stainScans}\n• Сравнений средств: ${compareScans}\n• Привлечено по рефералкам: ${referrals}\n• Оценки 👍 ${fbUp} / 👎 ${fbDown}\n• Нажатий «Вызвать технолога»: ${callCta}`;
                await sendMessage(chatId, statsMessage);
            } catch (e) {
                console.error("Failed to get stats:", e);
                await sendMessage(chatId, "⚠️ Не удалось получить статистику. Ошибка при доступе к KV.");
            }
            return; // Stop processing ONLY for the admin
        } 
        // Non-admins fall through and are processed by the AI as a regular text message
    }

    // Per-user rate limit (protects Vertex spend / abuse during viral spikes).
    const rlCount = await hitRateLimit(chatId);
    if (rlCount > RATE_LIMIT_MAX) {
        // Notify exactly once when the limit is first crossed, then stay silent.
        if (rlCount === RATE_LIMIT_MAX + 1) {
            await sendMessage(chatId, '⏳ Слишком много запросов подряд. Дай мне ~минуту передохнуть и пришли снова 🙏');
        }
        return;
    }

    // Mid-comparison? Drive the two-step compare flow and stop here so the
    // photo never falls through to the single-photo analyzer or gets
    // double-charged. Checked after the rate limit so it stays abuse-safe.
    const compareState = await getCompareState(chatId);
    console.log(`[Compare] Chat ${chatId} compareState:`, compareState);
    if (compareState) {
        console.log(`[Compare] Calling handleCompareStep for chat ${chatId}, stage: ${compareState.stage}`);
        await handleCompareStep(chatId, message, compareState);
        return;
    }

    // Fetch conversation history for context
    const history = await getConversationHistory(chatId);

    // Дневная квота: тратят её только НОВЫЕ разборы — фото, картинка-документ
    // или ПЕРВЫЙ текстовый вопрос новой темы (history пуст). Follow-up уточнения
    // в рамках текущего диалога (history.length > 0) бесплатны. Анти-флуд выше
    // работает независимо. Админ — без лимита (задел: можно добавить vip:*).
    const isPhotoReq = Array.isArray(message.photo) && message.photo.length > 0;
    const isImageDocReq = !!message.document
        && typeof message.document.mime_type === 'string'
        && message.document.mime_type.startsWith('image/');
    const textForQuota = typeof message.text === 'string' ? message.text : message.caption;
    const isTextReq = typeof textForQuota === 'string' && textForQuota.trim().length > 0;
    const isNewAnalysis = isPhotoReq || isImageDocReq || (isTextReq && history.length === 0);

    // Была ли списана дневная квота за этот разбор — чтобы вернуть её при сбое.
    let quotaCharged = false;
    if (chatId !== ADMIN_CHAT_ID && isNewAnalysis) {
        // Лимит динамический: база + бонус за приглашённых друзей.
        const limit = await effectiveDailyLimit(chatId);
        const used = await hitDailyQuota(chatId);
        if (used > limit) {
            // Уведомляем ровно один раз при пересечении лимита, далее — тишина.
            // Списанный сверх-лимитный инкремент возвращаем — разбор не выполнялся.
            await refundDailyQuota(chatId);
            if (used === limit + 1) {
                await sendMessage(chatId, dailyLimitMessage(limit), { replyMarkup: buildShareKeyboard(chatId) });
            }
            return;
        }
        quotaCharged = true;
    }

    if (Array.isArray(message.photo) && message.photo.length > 0) {
        const photo = message.photo[message.photo.length - 1]; // highest resolution
        const statusId = await tgSendStatus(chatId, '🔍 Принял фото. Запускаю химический анализ…');
        await sendTypingAction(chatId);
        // Photos start a new conversation; history is handled inside the function.
        const ok = await processPhotoInBackground(chatId, photo, statusId);
        if (!ok && quotaCharged) await refundDailyQuota(chatId);
        return;
    }

    const docMime: string | undefined = message.document?.mime_type;
    if (message.document && typeof docMime === 'string' && docMime.startsWith('image/')) {
        const statusId = await tgSendStatus(chatId, '🔍 Принял изображение. Запускаю химический анализ…');
        await sendTypingAction(chatId);
        // Photos start a new conversation; history is handled inside the function.
        const ok = await processPhotoInBackground(chatId, { file_id: message.document.file_id }, statusId);
        if (!ok && quotaCharged) await refundDailyQuota(chatId);
        return;
    }

    const userText: string | undefined =
        typeof message.text === 'string' ? message.text : message.caption;
    if (typeof userText === 'string' && userText.trim().length > 0) {
        // If there's no history, it's a new question. Otherwise, it's a follow-up.
        let statusId: number | null = null;
        if (history.length === 0) {
            statusId = await tgSendStatus(chatId, '🧪 Принял вопрос. Анализирую и готовлю экспертный вердикт…');
        }
        await sendTypingAction(chatId);
        // Pass the context (history) to the processing function.
        const ok = await processTextInBackground(chatId, userText.trim(), history, statusId);
        if (!ok && quotaCharged) await refundDailyQuota(chatId);
        return;
    }

    await sendMessage(chatId, 'Пожалуйста, отправьте /start, пришлите фото загрязнения 📸 или опишите проблему текстом — я дам экспертный вердикт.', { replyMarkup: buildMainKeyboard() });
}

export async function POST(request: Request) {
    // Webhook authenticity: reject anything that doesn't carry our secret token.
    // Configure the same value via setWebhook's secret_token + TELEGRAM_WEBHOOK_SECRET.
    if (TELEGRAM_WEBHOOK_SECRET) {
        const provided = request.headers.get('X-Telegram-Bot-Api-Secret-Token');
        if (provided !== TELEGRAM_WEBHOOK_SECRET) {
            return new Response('forbidden', { status: 403 });
        }
    }

    let body: any;
    try {
        body = await request.json();
    } catch {
        // Malformed payload — acknowledge so Telegram does not retry.
        return new Response('ok', { status: 200 });
    }

    // Idempotency: in-memory fast path (same isolate) + KV (cross-isolate).
    const updateId = body?.update_id;
    if (typeof updateId === 'number') {
        if (seenUpdates.has(updateId)) {
            return new Response('ok', { status: 200 });
        }
        rememberUpdate(updateId);
        if (await isDuplicateUpdate(updateId)) {
            return new Response('ok', { status: 200 });
        }
    }

    // All heavy lifting (Telegram download + Gemini) runs in one promise.
    const work = handleUpdate(body).catch((error) => {
        console.error('Error handling Telegram update:', error);
    });

    // CRITICAL FIX: on Cloudflare we must hand the promise to the runtime via
    // ctx.waitUntil(). Otherwise the isolate is destroyed the instant we return
    // the Response and the background analysis is killed mid-flight.
    try {
        const { ctx } = getRequestContext();
        ctx.waitUntil(work);
    } catch {
        // Local `next dev` has no Cloudflare context: just await inline.
        await work;
    }

    // Acknowledge instantly so Telegram never times out or retries.
    return new Response('ok', { status: 200 });
}