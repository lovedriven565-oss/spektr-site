/// <reference types="@cloudflare/workers-types" />

// ============================================================================
// CONFIG — single source of truth for env, tunables and shared types.
// No imports from other _bot modules: this is the bottom of the dependency
// graph so every other module can safely import from here.
// ============================================================================

export const TELEGRAM_AI_BOT_TOKEN = process.env.TELEGRAM_AI_BOT_TOKEN;
export const TELEGRAM_API_URL = `https://api.telegram.org/bot${TELEGRAM_AI_BOT_TOKEN}`;
export const GOOGLE_CLOUD_PROJECT_ID = process.env.GOOGLE_CLOUD_PROJECT_ID;
export const GOOGLE_CLOUD_REGION = process.env.GOOGLE_CLOUD_REGION || 'us-central1';
export const ADMIN_CHAT_ID = 1184651845;
export const BOT_USERNAME = 'CleanScan_Ai_bot';
export const TELEGRAM_WEBHOOK_SECRET = process.env.TELEGRAM_WEBHOOK_SECRET;

export const RATE_LIMIT_MAX = 12;          // max requests per window per chat
export const RATE_LIMIT_WINDOW_SEC = 60;   // sliding window length in seconds
export const DAILY_LIMIT_MAX = 3;          // базовых AI-разборов на пользователя в сутки
export const REFERRAL_BONUS_PER_INVITE = 2; // +разборов в день за каждого приглашённого друга
export const REFERRAL_BONUS_CAP = 20;      // потолок бонуса от рефералов (анти-абуз)
export const DAILY_TTL_SECONDS = 60 * 60 * 48; // 48ч: ключ самоочищается, покрывает сдвиг таймзоны
export const VERTEX_TIMEOUT_MS = 25_000;   // Vertex AI может думать долго, но не дольше бюджета waitUntil
export const TELEGRAM_TIMEOUT_MS = 15_000; // getFile / скачивание файла / sendMessage
export const MAX_IMAGE_BYTES = 8 * 1024 * 1024; // 8 МБ: защита памяти изолята от тяжёлых document-картинок

export const HISTORY_TTL_SECONDS = 60 * 15; // Keep history for 15 minutes
export const MAX_HISTORY_LENGTH = 10;       // Max number of user/model messages to keep

export const COMPARE_TTL_SECONDS = 60 * 10; // 10 min to send the second photo

// --- Shared types ---------------------------------------------------------

export interface Message {
    role: 'user' | 'model';
    parts: any[];
}

export interface ServiceAccount {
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

export interface CompareState {
    stage: 'first' | 'second';
    firstFileId?: string;
}

// Любой внешний fetch должен иметь жёсткий дедлайн: на Cloudflare у waitUntil
// ограниченный бюджет, а зависший Gemini/Telegram молча убивает фоновую задачу.
// AbortSignal.timeout бросит TimeoutError, который ловится вызывающим try/catch.
export function fetchWithTimeout(url: string, init: RequestInit, timeoutMs: number): Promise<Response> {
    return fetch(url, { ...init, signal: AbortSignal.timeout(timeoutMs) });
}
