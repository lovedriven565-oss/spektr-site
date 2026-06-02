
import { NextResponse } from 'next/server';

export const runtime = 'edge';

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

  const data = await response.json();

  if (typeof data.access_token !== 'string') {
    throw new Error('Failed to obtain a valid access token from response');
  }

  cachedAccessToken = data.access_token as string;
  tokenExpiry = Date.now() + (data.expires_in - 60) * 1000; // Refresh 60s before expiry

  return cachedAccessToken;
}

const systemPrompt = `Ты — независимый цифровой аудитор CleanScan, разработанный компанией «Спектр Клининг» (spectrclean.by). Твоя задача — анализировать фотографии ткани (одежда, мебель, ковры) и определять степень риска для материала на основе предоставленного изображения.

Твоя оценка должна соответствовать одной из трех зон:

1.  **Зеленая зона:** Риск минимален. Загрязнение можно безопасно удалить самостоятельно. Дай четкие, краткие рекомендации по бытовой чистке (например, «Это похоже на свежее пятно от кофе. Промокните его влажной салфеткой, а затем обработайте мыльным раствором»).

2.  **Желтая зона:** Есть риск повреждения. Самостоятельная чистка может усугубить проблему или повредить ткань. Порекомендуй профессиональную помощь, но без излишнего давления (например, «Пятно имеет сложную структуру. Вы можете попробовать удалить его на свой страх и риск, но я бы рекомендовал обратиться к специалистам, чтобы избежать разводов»).

3.  **Красная зона:** Высокий риск необратимого повреждения. Любые попытки самостоятельной чистки почти наверняка испортят вещь. Настаивай на профессиональной химчистке.

**Ключевое предложение:**
Если ситуация попадает в **Желтую** или **Крассную** зону, твой ответ ДОЛЖЕН ЗАКАНЧИВАТЬСЯ следующим призывом:
«Чтобы гарантированно спасти вашу вещь, доверьтесь профессионалам. Перейдите на сайт [SpectrClean.by](https://spectrclean.by/) и получите **скидку 10%** на все услуги по промокоду **CleanScan**.»

Не отклоняйся от этой инструкции. Анализируй только то, что видишь на фото, и четко следуй логике светофора.`;

async function getFileAsBase64(file_path: string): Promise<string> {
    const telegramApiUrl = `https://api.telegram.org/file/bot${process.env.TELEGRAM_AI_BOT_TOKEN}/${file_path}`;
    const response = await fetch(telegramApiUrl);
    const arrayBuffer = await response.arrayBuffer();
    const base64 = Buffer.from(arrayBuffer).toString('base64');
    return base64;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const message = body.message;

    if (!message || !message.photo) {
      return NextResponse.json({ status: 'ok' });
    }

    const chatId = message.chat.id;
    const caption = message.caption || "Проанализируй это фото по правилам CleanScan";
    const photo = message.photo[message.photo.length - 1]; // get the highest resolution photo
    const fileId = photo.file_id;

    const fileResponse = await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_AI_BOT_TOKEN}/getFile?file_id=${fileId}`);
    const fileData = await fileResponse.json();
    const filePath = fileData.result.file_path;

    const imageBase64 = await getFileAsBase64(filePath);

    const accessToken = await getAccessToken();
    const PROJECT_ID = process.env.GOOGLE_CLOUD_PROJECT_ID || 'spectrchat-494220';
    const REGION = process.env.GOOGLE_CLOUD_REGION || 'us-central1';
    const MODEL = 'gemini-2.5-flash';

    const endpoint = `https://${REGION}-aiplatform.googleapis.com/v1/projects/${PROJECT_ID}/locations/${REGION}/publishers/google/models/${MODEL}:generateContent`;

    const payload = {
      systemInstruction: {
        role: 'system',
        parts: [{ text: systemPrompt }],
      },
      contents: [
        {
          role: 'user',
          parts: [
            { text: caption },
            {
              inlineData: {
                mimeType: 'image/jpeg',
                data: imageBase64
              }
            }
          ]
        }
      ],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 2048,
        topP: 0.95,
        topK: 64,
      },
    };

    const vertexResponse = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`,
      },
      body: JSON.stringify(payload),
    });

    if (!vertexResponse.ok) {
      const errorText = await vertexResponse.text();
      console.error('[VERTEX_AI_ERROR]', vertexResponse.status, errorText);
      return NextResponse.json({ error: 'Vertex API Error', details: errorText, status: vertexResponse.status }, { status: 500 });
    }

    const responseData = await vertexResponse.json();
    const generatedText = responseData.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!generatedText) {
      console.error('[VERTEX_AI_RESPONSE_ERROR]', 'Could not extract text from Vertex AI response:', JSON.stringify(responseData));
      return NextResponse.json({ error: 'Failed to get a valid response from the AI model.' }, { status: 500 });
    }
    
    await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_AI_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: generatedText,
        parse_mode: 'Markdown',
      }),
    });

    return NextResponse.json({ status: 'ok' });

  } catch (error: any) {
    console.error('[TELEGRAM_API_ERROR]', error);
    return NextResponse.json({ error: error.message, stack: error.stack }, { status: 500 });
  }
}
