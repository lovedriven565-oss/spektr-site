// ============================================================================
// AI — the ONLY module that talks to Vertex AI. Service-account auth (manual
// JWT/JWS), the shared generation endpoint, controlled-generation schemas and
// the photo/compare analyzers all live here. Nothing here knows about Telegram.
// ============================================================================

import { z } from 'zod';
import {
    type Message,
    type ServiceAccount,
    GOOGLE_CLOUD_PROJECT_ID,
    GOOGLE_CLOUD_REGION,
    VERTEX_TIMEOUT_MS,
    fetchWithTimeout,
} from './config';
import {
    SYSTEM_INSTRUCTION,
    UNIFIED_PHOTO_SYSTEM_INSTRUCTION,
    COMPARE_SYSTEM_INSTRUCTION,
} from './prompts';
import {
    PHOTO_CATEGORY_TAGS,
    PRODUCT_TAGS,
    DANGER_LEVELS,
} from './taxonomy';

// --- Service-account auth -------------------------------------------------

let cachedAccessToken: string | null = null;
let tokenExpiry: number = 0;

function str_to_base64UrlEncode(data: string): string {
    return btoa(data).replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
}

function parsePemKey(pem: string): string {
    return pem.replace('-----BEGIN PRIVATE KEY-----', '').replace('-----END PRIVATE KEY-----', '').replace(/\s/g, '');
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

export async function getAccessToken(): Promise<string> {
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
            }, VERTEX_TIMEOUT_MS);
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

// Shared Vertex AI endpoint builder so the stain pipeline and the Shelf
// Scanner pipeline can never drift apart on project/region/model.
export function vertexModelUrl(): string {
    return `https://${GOOGLE_CLOUD_REGION}-aiplatform.googleapis.com/v1/projects/${GOOGLE_CLOUD_PROJECT_ID}/locations/${GOOGLE_CLOUD_REGION}/publishers/google/models/gemini-2.5-flash:generateContent`;
}

// --- Text generation ------------------------------------------------------

// Single entry point to Vertex AI for the TEXT pipeline. Feeds `parts` (pure
// text) through here so the bot's identity (SYSTEM_INSTRUCTION) and generation
// config stay perfectly consistent.
export async function generateWithGemini(userParts: any[], history: Message[] = []): Promise<string> {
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
            // Lowered for determinism: less drift / fewer hallucinations while
            // keeping enough flair for the persona's voice.
            temperature: 0.55,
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

// --- Photo analyzer schema ------------------------------------------------

// Vertex AI controlled-generation schema (OpenAPI subset).
const UNIFIED_PHOTO_RESPONSE_SCHEMA = {
    type: 'OBJECT',
    properties: {
        content_type: { type: 'STRING', enum: ['stain', 'product_readable', 'product_unreadable', 'other'] },
        // V2 AdTech metadata — enum-constrained from the single taxonomy source
        // so Vertex controlled-generation physically cannot emit an unknown tag.
        category_tag: { type: 'STRING', enum: [...PHOTO_CATEGORY_TAGS] },
        danger_index: { type: 'STRING', enum: [...DANGER_LEVELS] },
        response_markdown: { type: 'STRING' },
    },
    required: ['content_type', 'response_markdown', 'category_tag', 'danger_index'],
};

// Runtime validation of the model's JSON. zod guarantees the shape before we
// ever touch the fields, so a malformed LLM response can never crash the bot.
const photoAnalysisSchema = z.object({
    content_type: z.enum(['stain', 'product_readable', 'product_unreadable', 'other']),
    // V2 AdTech metadata — validated against the single taxonomy source.
    category_tag: z.enum(PHOTO_CATEGORY_TAGS),
    danger_index: z.enum(DANGER_LEVELS),
    response_markdown: z.string().trim().min(1).max(6000),
});
export type PhotoAnalysis = z.infer<typeof photoAnalysisSchema>;

// The single multimodal call: classifies the photo AND writes the final
// answer in one generation. Returns null on any transport/parse failure so the
// caller can show a graceful fallback instead of crashing.
export async function analyzePhoto(imageBase64: string): Promise<PhotoAnalysis | null> {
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
                // Low temperature: structured audit must be deterministic and
                // grounded in the actually-visible components, not creative.
                temperature: 0.4,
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

// --- Compare analyzer schema ----------------------------------------------

const COMPARE_RESPONSE_SCHEMA = {
    type: 'OBJECT',
    properties: {
        content_type: { type: 'STRING', enum: ['comparison', 'invalid'] },
        category_tag: { type: 'STRING', enum: [...PRODUCT_TAGS] },
        danger_index_a: { type: 'STRING', enum: [...DANGER_LEVELS] },
        danger_index_b: { type: 'STRING', enum: [...DANGER_LEVELS] },
        response_markdown: { type: 'STRING' },
    },
    required: ['content_type', 'response_markdown', 'category_tag', 'danger_index_a', 'danger_index_b'],
};

const compareAnalysisSchema = z.object({
    content_type: z.enum(['comparison', 'invalid']),
    category_tag: z.enum(PRODUCT_TAGS),
    danger_index_a: z.enum(DANGER_LEVELS),
    danger_index_b: z.enum(DANGER_LEVELS),
    response_markdown: z.string().trim().min(1).max(6000),
});
export type CompareAnalysis = z.infer<typeof compareAnalysisSchema>;

// Single multimodal call that sees BOTH product photos and writes the final
// comparison verdict. Null on any transport/parse failure for graceful fallback.
export async function analyzeCompare(imageA: string, imageB: string): Promise<CompareAnalysis | null> {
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
                // Low temperature for a deterministic, grounded comparison.
                temperature: 0.4,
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
