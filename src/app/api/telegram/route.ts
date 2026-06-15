/// <reference types="@cloudflare/workers-types" />
// ============================================================================
// CleanScan AI — Telegram webhook (Cloudflare Pages edge runtime).
//
// This route is a THIN controller. All behaviour lives in _bot/*:
//   • config.ts    — env, tunables, shared types
//   • prompts.ts   — Vertex AI system instructions
//   • telegram.ts  — Bot API transport, formatting, keyboards, image download
//   • kv.ts        — CONVERSATIONS_KV access (history, quota, analytics, state)
//   • ai.ts        — Vertex AI auth, schemas, photo/compare analyzers
//   • handlers.ts  — orchestration + handleUpdate router
//
// Responsibilities kept here: webhook auth, update de-duplication, and handing
// the work to the Cloudflare runtime via ctx.waitUntil so the background
// analysis survives after we return the 200.
// ============================================================================

import { getRequestContext } from '@cloudflare/next-on-pages';
import { TELEGRAM_WEBHOOK_SECRET } from './_bot/config';
import { isDuplicateUpdate } from './_bot/kv';
import { handleUpdate } from './_bot/handlers';

export const runtime = 'edge';

// --- In-memory dedup to neutralise Telegram retries within an isolate ---
const seenUpdates = new Set<number>();
function rememberUpdate(id: number) {
    seenUpdates.add(id);
    if (seenUpdates.size > 1000) {
        const first = seenUpdates.values().next().value;
        if (first !== undefined) seenUpdates.delete(first);
    }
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
