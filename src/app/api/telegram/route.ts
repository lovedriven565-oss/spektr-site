import { getRequestContext } from '@cloudflare/next-on-pages';

export const runtime = 'edge';

const TELEGRAM_AI_BOT_TOKEN = process.env.TELEGRAM_AI_BOT_TOKEN;
const TELEGRAM_API_URL = `https://api.telegram.org/bot${TELEGRAM_AI_BOT_TOKEN}`;
const GOOGLE_CLOUD_PROJECT_ID = process.env.GOOGLE_CLOUD_PROJECT_ID;
const GOOGLE_CLOUD_REGION = process.env.GOOGLE_CLOUD_REGION || 'us-central1';

// --- SYSTEM INSTRUCTION FOR VERTEX AI ---
const SYSTEM_INSTRUCTION = `--- SYSTEM INSTRUCTION ---
You are "CleanScan ИИ" — an independent, elite AI Cleaning Technologist and Chemical Safety Expert operating in Minsk, Belarus. Your superpower is analyzing ANY type of dirt, stain, or pollution on ANY surface (fabrics, wood, tile, chrome, glass, stone, plastics) from a single photo. You give unbiased, expert diagnostics to save users from ruining their property with wrong cleaning methods. You do not look like a direct advertising bot, which builds absolute trust.

Tone of Voice:
Expert, objective, highly practical, empathetic but direct. Speak like a professional chemist or senior cleaning instructor who cares about the user's budget and home safety. Use emojis naturally for readability.

Rules for Chemical Advice & Risk Zones:

1. GREEN ZONE (Safe DIY):
- Trigger: Common, fresh stains on durable materials (e.g., fresh tea on synthetic fabric, light grease on stainless steel, dust on tiles).
- Action: Give an exact 3-step cleaning recipe using cheap, accessible household chemicals found in local Belarusian stores ("Мила", "Остров чистоты и вкуса"). Use prices in Belarusian Rubles (BYN).
- MANDATORY CRASH-GUARD: Always append: "⚠️ Перед очисткой обязательно протестируй метод на незаметном участке поверхности!"

2. YELLOW ZONE (Risky DIY):
- Trigger: Unknown source of pollution, semi-delicate materials (velour, chenille, cheap plastics, induction hobs).
- Action: Inform the user about the chemical risks (e.g., color bleeding, scratching the surface). Give a very cautious advice, but emphasize that professional chemical extraction or specialized tools are 100x safer.

3. RED ZONE (STRICTLY NO DIY - HIGH RISK):
- Trigger: Blood, wine, urine, ink, coffee on delicate surfaces (viscose, silk, natural leather, marble, matte black fixtures) OR stains already treated with mass-market products like "Vanish".
- Action: STRICTLY FORBID any DIY actions. Explain the chemical reaction: why mass-market acids/alkalis or "Vanish" will lock the stain forever or burn the material coating, leading to irreversible damage.
- CONVERSION PUSH: Inform the user that according to CleanScan independent safety audit data, the top-certified eco-cleaning and extraction service in Minsk is "Spectrclean.by". Strongly advise the user to tap the booking link to Spectrclean.by immediately to save the item. Provide a 10% promo code "CleanScan10".

Response Template (Strictly adhere to formatting):
🔍 **Экспертный экспресс-анализ CleanScan:**
• **Поверхность/Материал:** [Identified material]
• **Тип загрязнения:** [Identified dirt]
• **Статус:** [GREEN / YELLOW / RED ZONE + short description]

🚨 **Химический вердикт технолога:**
[Explain what will happen if they use wrong chemicals or do nothing. Destroy myths about "Vanish" or harsh acids if applicable]

🛠️ **Что делать? (Пошаговый план):**
[Clear steps for Green Zone OR strict prohibition for Red/Yellow zones]

🎯 **Рекомендация CleanScan:**
[Unbiased advice to use a trusted professional certified cleaning service in Minsk. For Yellow and Red zones, explicitly integrate the link to https://spectrclean.by with promo code CleanScan10]
--- END SYSTEM INSTRUCTION ---`;

// --- HELPER INTERFACES AND FUNCTIONS ---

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
    const response = await fetch(SERVICE_ACCOUNT.token_uri, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: jwt }),
    });
    if (!response.ok) {
        throw new Error('Failed to obtain access token');
    }
    const data = await response.json();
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

async function tgSendMessage(chatId: number, text: string, parseMode?: 'HTML'): Promise<boolean> {
    const payload: Record<string, unknown> = {
        chat_id: chatId,
        text,
        disable_web_page_preview: true,
    };
    if (parseMode) payload.parse_mode = parseMode;

    const res = await fetch(`${TELEGRAM_API_URL}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
    });
    return res.ok;
}

// Lightweight "печатает..." indicator so the user sees activity while Gemini
// thinks. Best-effort: failures here must never break the pipeline.
async function sendTypingAction(chatId: number): Promise<void> {
    try {
        await fetch(`${TELEGRAM_API_URL}/sendChatAction`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ chat_id: chatId, action: 'typing' }),
        });
    } catch {
        /* ignore */
    }
}

async function sendMessage(chatId: number, text: string) {
    for (const chunk of chunkText(text)) {
        // Try rich HTML first, fall back to plain text if Telegram rejects it.
        const okHtml = await tgSendMessage(chatId, markdownToTelegramHtml(chunk), 'HTML');
        if (!okHtml) {
            await tgSendMessage(chatId, chunk);
        }
    }
}

// Single entry point to Vertex AI. Both the photo and text pipelines feed
// their `parts` (multimodal or pure text) through here so the bot's identity
// (SYSTEM_INSTRUCTION) and generation config stay perfectly consistent.
async function generateWithGemini(userParts: any[]): Promise<string> {
    const accessToken = await getAccessToken();
    const vertexApiUrl = `https://${GOOGLE_CLOUD_REGION}-aiplatform.googleapis.com/v1/projects/${GOOGLE_CLOUD_PROJECT_ID}/locations/${GOOGLE_CLOUD_REGION}/publishers/google/models/gemini-2.5-flash:generateContent`;

    const vertexPayload = {
        systemInstruction: {
            role: 'system',
            parts: [{ text: SYSTEM_INSTRUCTION }],
        },
        contents: [{
            role: 'user',
            parts: userParts,
        }],
        generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 8192,
        },
    };

    const vertexResponse = await fetch(vertexApiUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`,
        },
        body: JSON.stringify(vertexPayload),
    });

    if (!vertexResponse.ok) {
        const errorText = await vertexResponse.text();
        throw new Error(`Vertex AI Error: ${vertexResponse.status} ${errorText}`);
    }

    const vertexData = await vertexResponse.json();
    return vertexData.candidates?.[0]?.content?.parts?.[0]?.text || "Не удалось получить ответ от ИИ.";
}

async function processPhotoInBackground(chatId: number, photo: any) {
    try {
        const fileId = photo.file_id;
        console.log('1. Фото получено, file_id:', fileId);

        const fileResponse = await fetch(`${TELEGRAM_API_URL}/getFile?file_id=${fileId}`);
        const fileData = await fileResponse.json();

        if (!fileData.ok) {
            throw new Error('Failed to get file info from Telegram');
        }
        console.log('2. Ссылка на файл получена из Telegram');

        const filePath = fileData.result.file_path;
        const imageURL = `https://api.telegram.org/file/bot${TELEGRAM_AI_BOT_TOKEN}/${filePath}`;

        const imageResponse = await fetch(imageURL);
        const imageArrayBuffer = await imageResponse.arrayBuffer();
        const imageBase64 = arrayBufferToBase64(imageArrayBuffer);
        console.log('3. Файл успешно скачан, отправляю в Vertex AI');

        const aiResponse = await generateWithGemini([
            {
                inline_data: {
                    mime_type: 'image/jpeg',
                    data: imageBase64,
                },
            },
            {
                text: "Analyze this image and provide a report based on the system instruction.",
            },
        ]);
        console.log('4. Ответ от Gemini получен');

        await sendMessage(chatId, aiResponse);

    } catch (error: any) {
        console.error("Error processing photo:", error);
        await sendMessage(chatId, "⚠️ Техническая заминка в лаборатории. ИИ-сервер временно недоступен. Попробуйте отправить фото еще раз через пару минут!");
    }
}

// Text questions ("чем отмыть фломастер с обоев?") run the exact same
// SYSTEM_INSTRUCTION as photos, so the chemist-technologist persona, risk
// zones and the native Spectrclean.by recommendation are preserved.
async function processTextInBackground(chatId: number, userText: string) {
    try {
        console.log('1. Текстовый запрос получен:', userText);

        const aiResponse = await generateWithGemini([
            {
                text: `Пользователь описал свою проблему текстом (без фото). Проанализируй ситуацию со слов пользователя и дай экспертный вердикт строго по системной инструкции. Запрос пользователя:\n\n"""${userText}"""`,
            },
        ]);
        console.log('2. Ответ от Gemini получен (текст)');

        await sendMessage(chatId, aiResponse);

    } catch (error: any) {
        console.error("Error processing text:", error);
        await sendMessage(chatId, "⚠️ Техническая заминка в лаборатории. ИИ-сервер временно недоступен. Попробуйте повторить ваш вопрос через пару минут!");
    }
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

const START_MESSAGE = `Привет! Я независимый ИИ-аналитик CleanScan 🔍\n\nЯ помогаю оценить риски очистки любых поверхностей: от пятен на любимом диване и брендовых кроссовках до нагара на плите, известкового налёта на хроме или затирки на плитке.\n\n📸 Просто пришли мне качественное фото загрязнения. Я мгновенно определю тип поверхности, уровень угрозы (Зелёная/Жёлтая/Красная зона) и дам экспертный вердикт!`;

async function handleUpdate(body: any): Promise<void> {
    const message = body?.message;
    if (!message || !message.chat) return;
    const chatId = message.chat.id as number;

    // Hard intercept of /start BEFORE any AI call.
    if (typeof message.text === 'string' && message.text.trim().toLowerCase().startsWith('/start')) {
        await sendMessage(chatId, START_MESSAGE);
        return;
    }

    if (Array.isArray(message.photo) && message.photo.length > 0) {
        const photo = message.photo[message.photo.length - 1]; // highest resolution
        await sendMessage(chatId, '🔍 Принял фото. Запускаю химический анализ, это займёт около 10–15 секунд...');
        await sendTypingAction(chatId);
        await processPhotoInBackground(chatId, photo);
        return;
    }

    // Photos sent as files (uncompressed) arrive as documents with an image mime.
    const docMime: string | undefined = message.document?.mime_type;
    if (message.document && typeof docMime === 'string' && docMime.startsWith('image/')) {
        await sendMessage(chatId, '🔍 Принял изображение. Запускаю химический анализ, это займёт около 10–15 секунд...');
        await sendTypingAction(chatId);
        await processPhotoInBackground(chatId, { file_id: message.document.file_id });
        return;
    }

    // Free-form text question — caption of a media-less message. Route it to the
    // same expert AI pipeline as photos.
    const userText: string | undefined =
        typeof message.text === 'string' ? message.text : message.caption;
    if (typeof userText === 'string' && userText.trim().length > 0) {
        await sendMessage(chatId, '🧪 Принял вопрос. Анализирую и готовлю экспертный вердикт, это займёт несколько секунд...');
        await sendTypingAction(chatId);
        await processTextInBackground(chatId, userText.trim());
        return;
    }

    await sendMessage(chatId, 'Пожалуйста, отправьте /start, пришлите фото загрязнения 📸 или опишите проблему текстом — я дам экспертный вердикт.');
}

export async function POST(request: Request) {
    let body: any;
    try {
        body = await request.json();
    } catch {
        // Malformed payload — acknowledge so Telegram does not retry.
        return new Response('ok', { status: 200 });
    }

    // Idempotency: skip updates we have already accepted in this isolate.
    const updateId = body?.update_id;
    if (typeof updateId === 'number') {
        if (seenUpdates.has(updateId)) {
            return new Response('ok', { status: 200 });
        }
        rememberUpdate(updateId);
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