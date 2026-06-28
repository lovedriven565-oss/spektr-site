/// <reference types="@cloudflare/workers-types" />
// ============================================================================
// FEEDBACK BOT — Telegram webhook endpoint.
//
// Responsibilities kept here: webhook auth, update de-duplication, and handing
// the work to the Cloudflare runtime via ctx.waitUntil so background processing
// survives after we return 200.
//
// All behaviour lives in _bot/*. This file intentionally has no business logic.
// ============================================================================

import { getRequestContext } from '@cloudflare/next-on-pages';
import { FEEDBACK_WEBHOOK_SECRET } from './_bot/config';
import { handleUpdate } from './_bot/handlers';

export const runtime = 'edge';

// ── In-memory dedup: neutralises Telegram retries within an isolate ──────────
const seenUpdates = new Set<number>();
function rememberUpdate(id: number): void {
  seenUpdates.add(id);
  if (seenUpdates.size > 500) {
    const first = seenUpdates.values().next().value;
    if (first !== undefined) seenUpdates.delete(first);
  }
}

// ── Webhook handler ───────────────────────────────────────────────────────────

export async function POST(request: Request): Promise<Response> {
  // 1. Auth — reject requests without the correct secret header.
  //    If FEEDBACK_WEBHOOK_SECRET is not set we allow all (dev / quick start).
  if (FEEDBACK_WEBHOOK_SECRET) {
    const provided = request.headers.get('X-Telegram-Bot-Api-Secret-Token');
    if (provided !== FEEDBACK_WEBHOOK_SECRET) {
      return new Response('forbidden', { status: 403 });
    }
  }

  // 2. Parse body — acknowledge malformed payloads so Telegram stops retrying.
  let body: any;
  try {
    body = await request.json();
  } catch {
    return new Response('ok', { status: 200 });
  }

  // 3. In-memory dedup (fast path — same isolate).
  const updateId: unknown = body?.update_id;
  if (typeof updateId === 'number') {
    if (seenUpdates.has(updateId)) {
      return new Response('ok', { status: 200 });
    }
    rememberUpdate(updateId);
  }

  // 4. Dispatch — run in background so we always return 200 quickly.
  const work = handleUpdate(body).catch((err) => {
    console.error('[fb:route] unhandled error in handleUpdate:', err);
  });

  try {
    const { ctx } = getRequestContext();
    ctx.waitUntil(work);
  } catch {
    // Local `next dev` has no Cloudflare context: await inline.
    await work;
  }

  return new Response('ok', { status: 200 });
}
