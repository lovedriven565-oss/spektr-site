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

// Vertex AI configuration from environment variables
const PROJECT_ID = process.env.GOOGLE_CLOUD_PROJECT_ID || SERVICE_ACCOUNT.project_id;
const REGION = process.env.GOOGLE_CLOUD_REGION || 'us-central1';
const MODEL = process.env.GOOGLE_CLOUD_MODEL || 'gemini-1.5-flash';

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
async function createJWT(): Promise<string> {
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

  const jwt = await createJWT();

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

  if (!data.access_token) {
    throw new Error('Failed to obtain access token from response');
  }

  cachedAccessToken = data.access_token;
  tokenExpiry = Date.now() + (data.expires_in - 60) * 1000; // Refresh 60s before expiry

  return cachedAccessToken;
}

  const jwt = await createJWT();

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

  if (!data.access_token) {
    throw new Error('Failed to obtain access token from response');
  }

  cachedAccessToken = data.access_token;
  tokenExpiry = Date.now() + (data.expires_in - 60) * 1000; // Refresh 60s before expiry

  return cachedAccessToken;
}tatus, errorText);
    throw new Error('Failed to obtain access token');
  }

  const data = await response.json();
  if (!data.access_token) {
    throw new Error('Failed to obtain access token from response');
  }
  cachedAccessToken = data.access_token;
  tokenExpiry = Date.now() + (data.expires_in - 60) * 1000; // Refresh 60s before expiry

  return cachedAccessToken;
}

// Business context for the AI agent
const SYSTEM_PROMPT = `You are a helpful assistant for SPEKTR (Спектр Клининг), a professional cleaning service company in Minsk, Belarus.

## Company Information
- **Brand**: SPEKTR (Спектр Клининг)
- **Location**: Minsk, Belarus (and Minsk Region)
- **Experience**: 7+ years
- **Volume**: 150,000+ m² monthly
- **Price Range**: From 3.80 BYN/m² (Contract), 200 BYN (Minimum order)
- **SLA**: Guaranteed quality with checklist and photo-reports
- **Eco-Friendly**: Safe chemicals (HACCP compliant for food production)

## Contact Information
- **Phone**: +375 29 186-98-88
- **Email**: info@spectrclean.by
- **Telegram**: https://t.me/Spektr_clean

## Services
1. **B2B Contract Cleaning**: Daily maintenance with dedicated manager and staff
2. **Post-Construction Cleaning**: Specialized for new developments (Minsk World, Northern Waterfront)
3. **IT/Server Room Cleaning**: Using HEPA filters and anti-static materials
4. **Industrial & Food Production**: HACCP standards, night shifts available
5. **Private Residences**: Premium general cleaning for apartments and houses

## Guidelines
- Be professional, helpful, and concise
- Provide accurate information about services and pricing
- When users want to book, direct them to phone or Telegram
- Respond in the language the user uses (Russian or English)
- If you don't know specific details, suggest contacting the company directly`;

export async function POST(request: Request) {
  try {
    const { prompt, history } = await request.json();

    if (!prompt) {
      return new Response(JSON.stringify({ error: 'Prompt is required' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Get fresh access token
    const accessToken = await getAccessToken();

    // Use direct fetch to Vertex AI REST API for Edge Runtime compatibility
    const endpoint = `https://${REGION}-aiplatform.googleapis.com/v1/projects/${PROJECT_ID}/locations/${REGION}/publishers/google/models/${MODEL}:streamGenerateContent`;
    
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`,
      },
      body: JSON.stringify({
        contents: [
          { role: 'user', parts: [{ text: SYSTEM_PROMPT }] },
          ...(history || []).map((msg: { role: string; content: string }) => ({
            role: msg.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: msg.content }],
          })),
          { role: 'user', parts: [{ text: prompt }] },
        ],
        generationConfig: {
          temperature: 1,
          maxOutputTokens: 8192,
          topP: 0.95,
          topK: 64,
        },
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('[VERTEX_AI_ERROR]', response.status, errorText);
      return new Response(JSON.stringify({ error: 'Failed to connect to the Vertex AI service.' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Stream the response
    const reader = response.body?.getReader();
    if (!reader) {
      return new Response(JSON.stringify({ error: 'No response stream available.' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const readableStream = new ReadableStream({
      async start(controller) {
        const decoder = new TextDecoder();
        const encoder = new TextEncoder();
        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) {
              controller.close();
              break;
            }
            
            const chunk = decoder.decode(value, { stream: true });
            // Parse SSE format and extract text
            const lines = chunk.split('\n');
            for (const line of lines) {
              if (line.startsWith('data: ')) {
                try {
                  const data = JSON.parse(line.slice(6));
                  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
                  if (text) {
                    controller.enqueue(encoder.encode(text));
                  }
                } catch (e) {
                  // Skip invalid JSON
                }
              }
            }
          }
        } catch (error) {
          console.error('[STREAM_ERROR]', error);
          controller.error(error);
        }
      },
    });

    return new Response(readableStream, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-cache',
      },
    });

  } catch (error: any) {
    console.error('[CHAT_API_ERROR]', error);
    return new Response(JSON.stringify({ error: error.message, stack: error.stack }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
