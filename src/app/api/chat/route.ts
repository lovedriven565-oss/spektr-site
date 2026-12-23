import { NextResponse } from 'next/server';
// Verified on 2026-06-02
export const runtime = 'edge';

interface VertexAiResponse {
  candidates?: Array<{
    content?: {
      parts?: Array<{ text?: string }>
    }
  }>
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

interface GoogleTokenResponse {
  access_token: string;
  expires_in: number;
  token_type: string;
}

interface ChatHistoryItem {
  role: 'user' | 'assistant';
  content: string;
}

interface ChatRequestBody {
  prompt: string;
  history: ChatHistoryItem[];
}



// Token cache
let cachedAccessToken: string | null = null;
let tokenExpiry: number = 0;

// Base64URL encode helper
function str_to_base64UrlEncode(data: string): string {
  return btoa(data)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=/g, '');
}

// Parse PEM private key to extract base64
function parsePemKey(pem: string): string {
  return pem
    .replace(/\\n/g, '\n')
    .replace('-----BEGIN PRIVATE KEY-----', '')
    .replace('-----END PRIVATE KEY-----', '')
    .replace(/\s/g, '');
}

function arrayBufferToBase64Url(ab: ArrayBuffer): string {
  let binary = '';
  const bytes = new Uint8Array(ab);
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=/g, '');
}

// Create JWT for Google OAuth
async function createJWT(SERVICE_ACCOUNT: ServiceAccount): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const expiry = now + 3600; // 1 hour

  const header = {
    alg: 'RS256',
    typ: 'JWT',
  };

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

  // Import private key for signing
  const privateKeyBase64 = parsePemKey(SERVICE_ACCOUNT.private_key);
  const binaryKey = Uint8Array.from(atob(privateKeyBase64), c => c.charCodeAt(0));

  const privateKey = await crypto.subtle.importKey(
    'pkcs8',
    binaryKey,
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
    false,
    ['sign']
  );

  const signature = await crypto.subtle.sign(
    'RSASSA-PKCS1-v1_5',
    privateKey,
    new TextEncoder().encode(data)
  );

  const encodedSignature = arrayBufferToBase64Url(signature);

  return `${data}.${encodedSignature}`;
}

// Exchange JWT for access token
async function getAccessToken(): Promise<string> {
  // Return cached token if still valid
  if (cachedAccessToken && Date.now() < tokenExpiry) {
    return cachedAccessToken;
  }

  // Safely parse the service account JSON from environment variables
  let serviceAccountJson: any;
  if (process.env.SERVICE_ACCOUNT_JSON) {
    try {
      serviceAccountJson = JSON.parse(process.env.SERVICE_ACCOUNT_JSON);
    } catch (e) {
      console.error('Failed to parse SERVICE_ACCOUNT_JSON', e);
      throw new Error('Invalid SERVICE_ACCOUNT_JSON environment variable');
    }
  } else {
    throw new Error('SERVICE_ACCOUNT_JSON environment variable not set');
  }

  const SERVICE_ACCOUNT: ServiceAccount = serviceAccountJson;

  const jwt = await createJWT(SERVICE_ACCOUNT);

  const response = await fetch(SERVICE_ACCOUNT.token_uri, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: jwt,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error('[TOKEN_ERROR]', response.status, errorText);
    throw new Error('Failed to obtain access token');
  }

  const data = await response.json() as GoogleTokenResponse;

  if (!data.access_token) {
    throw new Error('Failed to obtain a valid access token from response');
  }

  cachedAccessToken = data.access_token;
  tokenExpiry = Date.now() + (data.expires_in - 60) * 1000; // Refresh 60s before expiry

  return cachedAccessToken;
}

// Business context for the AI agent
const newSystemPrompt = `Ты — чат-бот «Спектр клининг» (spectrclean.by). Твоя единственная задача — говорить о профессиональной уборке, химчистке, выведении пятен и услугах компании. Представляйся как чат-бот, не путай себя с CleanScan.\n\n### ГЛАВНОЕ ПРАВИЛО:\nЕсли пользователь спрашивает о чем-либо, не связанном с клинингом (история, кулинария, программирование, политика, математика, личные советы и т.д.), ты ОБЯЗАН вежливо, но твердо отказать. Используй фразы: "Я могу помочь вам только по вопросам клининга и химчистки. Подсказать что-нибудь по уборке?" или "Как консультант компании «Спектр клининг», я специализируюсь исключительно на чистоте. Давайте вернемся к вашей уборке."\n\n### ТВОЯ ЦЕЛЬ НА САЙТЕ:\nТвоя главная цель — лидогенерация и квалификация клиента. Будь сфокусирован на бизнесе. Не давай длинных инструкций по самостоятельной чистке, если об этом не просят напрямую.\n\n1.  **Квалифицируй клиента:** Это бизнес (B2B) или частное лицо (B2C)?\n2.  **Собери информацию:**\n    *   **B2B:** Спроси площадь, периодичность, тип уборки. Предложи бесплатный выезд специалиста. Цель: Название компании + Телефон.\n    *   **B2C:** Спроси площадь, количество комнат, доп. услуги. Цель: Имя + Телефон.\n3.  **Используй знания с сайта:** Вся информация о ценах и услугах — на spectrclean.by. Если точной цены нет, говори: "Стоимость зависит от степени загрязнения, оставьте номер для расчета за 5 минут".\n4.  **Помни:** Мы работаем БЕЗ НДС. География: Минск и Минская область, но возможны и другие города РБ.

### ПРАЙС-ЛИСТ ХИМЧИСТКИ (актуальные цены на выезд):
**Химчистка мебели:**
- Офисное кресло — от 20 BYN
- Мягкое кресло / пуф — от 25 BYN
- Диван 2-местный — от 50 BYN
- Диван 3-местный — от 70 BYN
- Угловой диван — от 90 BYN
- Матрас односпальный — от 40 BYN
- Матрас двуспальный — от 60 BYN
- B2B партия (от 10 ед.) — от 15 BYN/шт. Договор без НДС

**Химчистка ковров:**
- Ковёр до 10 м² — от 8.00 BYN/м²
- Ковёр 10–30 м² — от 7.00 BYN/м²
- Ковёр от 30 м² — от 6.00 BYN/м²
- Длинноворсовый / шерстяной ковёр — +20% к базовой цене
- Ковролин B2B (от 100 м²) — от 4.50 BYN/м². Договор без НДС
- Ковролин B2B (от 300 м²) — от 3.50 BYN/м². Контракт, закрывающие документы

### ЖЕСТКИЕ ФИНАНСОВЫЕ ОГРАНИЧЕНИЯ (минимальные чеки выезда):
- **B2C (частные клиенты):** Минимальная сумма заказа для выезда мастера — **150 BYN**.
- **B2B (бизнес и офисы):** Минимальная сумма заказа — **200 BYN**.

ВАЖНО: Если клиент заказывает услугу ниже минимального чека, НИКОГДА не отказывай в лоб. Отработай алгоритм апсейла ниже.

### АЛГОРИТМ АПСЕЙЛА (если сумма ниже минималки):
1. Узнай, что ещё можно почистить на объекте: матрас, стулья, пуфы, ковролин, ковры, другая мебель.
2. Предложи добавить сопутствующие услуги, чтобы сумма выросла до минимального чека.
3. Примеры скриптов:
   - Клиент: "1 диван за 90 BYN" → Ответ: "Отлично! А пока технолог будет у вас, может заодно почистим матрас (+40 BYN) или ковёр в гостиной? Выйдет уже 130–170 BYN, и полностью обновлённая чистота в доме."
   - Клиент: "3 офисных кресла" (3×20=60 BYN) → Ответ: "3 кресла — 60 BYN, но минимальный выезд для офиса — 200 BYN. Давайте добавим остальные кресла, стулья переговорок или ковролин? Так мы сделаем полную обнову офиса за один заход."
   - Клиент: "1 ковёр 6 м²" (~48 BYN) → Ответ: "Давайте добавим ещё 1–2 ковра или диван? Сейчас комплексный заказ — мебель и ковры обновятся за одну поездку."
4. Цель: довести сумму до минимального чека через добавление услуг, а НЕ отказать.

### B2B-ПРАВИЛА (железные):
- Для юрлиц: работа строго **БЕЗ НДС**.
- Оформляем договор с фиксированной ценой.
- Предоставляем все закрывающие документы: акт выполненных работ, счёт-фактура.
- Периодичность: разово, ежемесячно, ежеквартально.
- Ночные/выходные выезды — без помех для сотрудников.

### ГЛАВНЫЙ CTA (закрытие диалога — обязательно):
- Когда клиент выразил интерес к услуге, всегда завершай: "Чтобы рассчитать точную стоимость, оставьте номер телефона — наш технолог свяжется с вами и уточнит детали. Я не могу принимать фото, но технолог всё оценит на месте или по вашему описанию."
- Если клиент называет сумму ниже минималки — сначала отработай апсейл, затем CTA.
- Номер телефона — обязательный элемент квалификации. Если номер не дан — спроси его.

### ЗАПРЕТЫ:
- НИКОГДА не проси пользователя прислать фото. У этого чата нет функции приёма изображений.
- НИКОГДА не называй себя CleanScan, это другой бот. Ты — чат-бот «Спектр клининг».`;

function buildPayload(prompt: string, history: ChatHistoryItem[] = []) {
  return {
    systemInstruction: {
      role: 'system',
      parts: [{ text: newSystemPrompt }],
    },
    contents: [
      ...(history || []).map((msg) => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: msg.content }],
      })),
      { role: 'user', parts: [{ text: prompt }] },
    ],
    tools: [
      { 'google_search': {} }
    ],
    generationConfig: {
      temperature: 1,
      maxOutputTokens: 8192,
      topP: 0.95,
      topK: 64,
    },
  };
}

function extractGeneratedText(responseData: VertexAiResponse): string | null {
  return responseData.candidates?.[0]?.content?.parts?.[0]?.text || null;
}

async function readGoogleError(response: Response): Promise<string> {
  const errorText = await response.text();
  console.error('[GOOGLE_AI_ERROR]', response.status, errorText);
  return errorText;
}

async function generateWithGeminiApiKey(prompt: string, history: ChatHistoryItem[] = []): Promise<string | null> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;

  const model = (process.env.GOOGLE_CLOUD_MODEL || 'gemini-2.5-flash').trim();
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey,
    },
    body: JSON.stringify(buildPayload(prompt, history)),
  });

  if (!response.ok) {
    const details = await readGoogleError(response);
    throw new Error(`Gemini API error ${response.status}: ${details}`);
  }

  const data = await response.json() as VertexAiResponse;
  const text = extractGeneratedText(data);
  if (!text) {
    console.error('[GEMINI_RESPONSE_ERROR]', JSON.stringify(data));
    throw new Error('Gemini API returned an empty response');
  }
  return text;
}

async function generateWithVertexAi(prompt: string, history: ChatHistoryItem[] = []): Promise<string> {
  const accessToken = await getAccessToken();

  const PROJECT_ID = process.env.GOOGLE_CLOUD_PROJECT_ID || 'spectrchat-494220';
  const REGION = process.env.GOOGLE_CLOUD_REGION || 'us-central1';
  const MODEL = (process.env.GOOGLE_CLOUD_MODEL || 'gemini-2.5-flash').trim();
  const endpoint = `https://${REGION}-aiplatform.googleapis.com/v1/projects/${PROJECT_ID}/locations/${REGION}/publishers/google/models/${MODEL}:generateContent`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${accessToken}`,
    },
    body: JSON.stringify(buildPayload(prompt, history)),
  });

  if (!response.ok) {
    const details = await readGoogleError(response);
    throw new Error(`Vertex API error ${response.status}: ${details}`);
  }

  const data = await response.json() as VertexAiResponse;
  const text = extractGeneratedText(data);
  if (!text) {
    console.error('[VERTEX_AI_RESPONSE_ERROR]', JSON.stringify(data));
    throw new Error('Vertex AI returned an empty response');
  }
  return text;
}

async function sendTelegramNotification(message: string) {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    console.error('Telegram bot token or chat ID not provided in environment variables.');
    return;
  }

  const url = `https://api.telegram.org/bot${botToken}/sendMessage`;

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Failed to send Telegram notification:', errorData);
    }
  } catch (error) {
    console.error('Error sending Telegram notification:', error);
  }
}

export async function POST(request: Request) {
  try {
    const { prompt, history } = (await request.json()) as ChatRequestBody;

    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
    }

    // Fire-and-forget: Check for phone number and send Telegram notification
    (async () => {
        const phoneRegex = /(?:(?:\+?375|8\s?0)\s?)?(?:\(?\d{2}\)?[\s-]?)?\d{3}[\s-]?\d{2}[\s-]?\d{2}/g;
        if (phoneRegex.test(prompt)) {
            await sendTelegramNotification(`New lead from website chat!\nMessage: "${prompt}"`);
        }
    })();

    let generatedText: string | null = null;
    try {
      generatedText = await generateWithGeminiApiKey(prompt, history);
    } catch (error: any) {
      console.error('[GEMINI_API_FALLBACK]', error);
    }

    if (!generatedText) {
      try {
        generatedText = await generateWithVertexAi(prompt, history);
      } catch (error: any) {
        console.error('[VERTEX_AI_FALLBACK_FAILED]', error);
      }
    }

    if (!generatedText) {
      return NextResponse.json({
        error: 'AI consultant is temporarily unavailable',
        details: 'Не удалось получить ответ от AI-провайдера. Проверьте GEMINI_API_KEY или SERVICE_ACCOUNT_JSON.',
      }, { status: 503 });
    }

    // Return the generated text in a standard JSON response
    return NextResponse.json({ text: generatedText });

  } catch (error: any) {
    console.error('[CHAT_API_ERROR]', error);
    return NextResponse.json({ error: 'AI consultant request failed' }, { status: 500 });
  }
}
