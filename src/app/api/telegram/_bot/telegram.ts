// ============================================================================
// TELEGRAM — all Bot API transport, message formatting, keyboards and image
// download helpers. The ONLY layer that talks to api.telegram.org. Nothing
// here knows about Vertex AI or KV.
// ============================================================================

import {
    TELEGRAM_API_URL,
    TELEGRAM_TIMEOUT_MS,
    TELEGRAM_AI_BOT_TOKEN,
    MAX_IMAGE_BYTES,
    BOT_USERNAME,
    fetchWithTimeout,
} from './config';

// --- Text formatting ------------------------------------------------------

// Русская плюрализация ("1 разбор", "2 разбора", "5 разборов").
export function plural(n: number, one: string, few: string, many: string): string {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return one;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return few;
    return many;
}

export function escapeHtml(text: string): string {
    return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Gemini answers in lightweight Markdown (**bold**, [text](url)). Telegram's
// legacy "Markdown" mode renders **bold** literally and returns 400 on any
// unbalanced character, so we convert to a safe HTML subset instead.
export function markdownToTelegramHtml(text: string): string {
    let out = escapeHtml(text);
    out = out.replace(/\*\*([\s\S]+?)\*\*/g, '<b>$1</b>');
    out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2">$1</a>');
    return out;
}

// Telegram hard-limits messages to 4096 chars; split on line boundaries.
export function chunkText(text: string, size = 3500): string[] {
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

// --- Keyboards ------------------------------------------------------------

// Persistent reply keyboard under the input field so users always have a
// 1-tap path into the core intents instead of guessing what to type.
export const BTN_SCAN = '🧴 Проверить состав';
export const BTN_STAIN = '🧼 Разобрать пятно';
export const BTN_COMPARE = '⚖️ Сравнить средства';
export const BTN_CALL = '📞 Вызвать технолога';
export const BTN_CANCEL = '❌ Отмена';

// Inline "Поделиться" button carrying a referral deep-link, so every forwarded
// report attributes new users back to the sharer (k-factor measurement).
export function shareButtonRow(chatId: number) {
    const refLink = `https://t.me/${BOT_USERNAME}?start=ref_${chatId}`;
    const shareText = 'Проверь свою бытовую химию на скрытую токсичность — ИИ-бот CleanScan разберёт состав за 15 секунд 👇';
    const shareUrl = `https://t.me/share/url?url=${encodeURIComponent(refLink)}&text=${encodeURIComponent(shareText)}`;
    return [{ text: '📤 Поделиться разбором', url: shareUrl }];
}

export function buildShareKeyboard(chatId: number) {
    return { inline_keyboard: [shareButtonRow(chatId)] };
}

// Keyboard attached under every verdict: share row + 1-tap quality feedback.
// The 👍/👎 buttons fire callback_query (fb:up / fb:down) handled by
// handleCallbackQuery, giving us a quality signal and material to tune prompts.
export function buildVerdictKeyboard(chatId: number) {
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

export function buildMainKeyboard() {
    return {
        keyboard: [
            [{ text: BTN_SCAN }, { text: BTN_STAIN }],
            [{ text: BTN_COMPARE }, { text: BTN_CALL }],
        ],
        resize_keyboard: true,
        input_field_placeholder: 'Пришли фото или опиши проблему…',
    };
}

// Minimal keyboard shown while the user is inside the two-step compare flow:
// only a way out, so they always know how to abandon the comparison.
export function buildCancelKeyboard() {
    return {
        keyboard: [[{ text: BTN_CANCEL }]],
        resize_keyboard: true,
        input_field_placeholder: 'Пришли фото состава средства…',
    };
}

// Inline keyboard for the conversion CTA: a direct link to the cleaning service.
export function buildCallKeyboard() {
    return { inline_keyboard: [[{ text: '🌐 Открыть Spectrclean.by', url: 'https://spectrclean.by' }]] };
}

// --- Transport ------------------------------------------------------------

export async function tgSendMessage(chatId: number, text: string, parseMode?: 'HTML', replyMarkup?: unknown): Promise<boolean> {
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
export async function sendTypingAction(chatId: number): Promise<void> {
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
export async function tgSendStatus(chatId: number, text: string): Promise<number | null> {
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
export async function tgEditStatus(chatId: number, messageId: number | null, text: string): Promise<void> {
    if (messageId == null) return;
    try {
        await fetchWithTimeout(`${TELEGRAM_API_URL}/editMessageText`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ chat_id: chatId, message_id: messageId, text, disable_web_page_preview: true }),
        }, TELEGRAM_TIMEOUT_MS);
    } catch { /* ignore */ }
}

export async function tgDeleteMessage(chatId: number, messageId: number | null): Promise<void> {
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
export async function tgAnswerCallback(callbackQueryId: string, text?: string): Promise<void> {
    try {
        await fetchWithTimeout(`${TELEGRAM_API_URL}/answerCallbackQuery`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ callback_query_id: callbackQueryId, ...(text ? { text } : {}) }),
        }, TELEGRAM_TIMEOUT_MS);
    } catch { /* ignore */ }
}

export async function tgEditReplyMarkup(chatId: number, messageId: number, replyMarkup: unknown): Promise<void> {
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
export async function setupBotCommands(): Promise<boolean> {
    const commands = [
        { command: 'start', description: 'Начать заново' },
        { command: 'scan', description: 'Как проверить состав средства' },
        { command: 'stain', description: 'Как разобрать пятно' },
        { command: 'compare', description: 'Сравнить два средства' },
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

export async function sendMessage(chatId: number, text: string, options?: { replyMarkup?: unknown }) {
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

// --- Image helpers --------------------------------------------------------

export function arrayBufferToBase64(ab: ArrayBuffer): string {
    let binary = '';
    const bytes = new Uint8Array(ab);
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
        binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
}

// Pulls a Telegram photo/document by file_id and returns it base64-encoded.
// Reused by the compare flow (which holds only the small file_id between
// steps and re-downloads at comparison time). Null on any failure or oversize.
export async function fetchTelegramImageBase64(fileId: string): Promise<string | null> {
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
export function extractImageFileId(message: any): string | null {
    if (Array.isArray(message?.photo) && message.photo.length > 0) {
        return message.photo[message.photo.length - 1].file_id ?? null;
    }
    const doc = message?.document;
    if (doc && typeof doc.mime_type === 'string' && doc.mime_type.startsWith('image/')) {
        return doc.file_id ?? null;
    }
    return null;
}
