// ============================================================================
// FEEDBACK BOT — setWebhook admin endpoint.
//
// Call once after deploy (or whenever the webhook URL changes):
//   GET /api/notify/feedback/setup?secret=YOUR_FEEDBACK_WEBHOOK_SECRET
//
// The ?secret= query param protects this endpoint from unauthorised callers.
// It should equal the value of FEEDBACK_WEBHOOK_SECRET in your env.
// ============================================================================

import { NextRequest, NextResponse } from 'next/server';
import { FEEDBACK_BOT_TOKEN, FEEDBACK_WEBHOOK_SECRET, TG_TIMEOUT_MS, BOT_COMMANDS, fetchWithTimeout } from '../_bot/config';

export const runtime = 'edge';

export async function GET(req: NextRequest): Promise<NextResponse> {
  // Guard: require ?secret= to match the env var (basic protection)
  if (FEEDBACK_WEBHOOK_SECRET) {
    const provided = req.nextUrl.searchParams.get('secret');
    if (provided !== FEEDBACK_WEBHOOK_SECRET) {
      return NextResponse.json({ ok: false, error: 'forbidden' }, { status: 403 });
    }
  }

  if (!FEEDBACK_BOT_TOKEN) {
    return NextResponse.json({ ok: false, error: 'TELEGRAM_BOT_TOKEN not set' }, { status: 503 });
  }

  // Derive the webhook URL from the incoming request (works on any domain)
  const origin = req.nextUrl.origin; // e.g. https://spectrclean.by
  const webhookUrl = `${origin}/api/notify/feedback`;

  try {
    const body: Record<string, unknown> = {
      url: webhookUrl,
      allowed_updates: ['message', 'edited_message', 'callback_query'],
      drop_pending_updates: true,
    };
    if (FEEDBACK_WEBHOOK_SECRET) body.secret_token = FEEDBACK_WEBHOOK_SECRET;

    const res = await fetchWithTimeout(
      `https://api.telegram.org/bot${FEEDBACK_BOT_TOKEN}/setWebhook`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      },
      TG_TIMEOUT_MS,
    );

    const data = await res.json() as { ok: boolean; description?: string };

    if (!data.ok) {
      console.error('[fb:setup] setWebhook failed:', data.description);
      return NextResponse.json({ ok: false, error: data.description }, { status: 502 });
    }

    console.log('[fb:setup] webhook registered:', webhookUrl);

    // Register bot commands so they show up in Telegram's menu
    try {
      await fetchWithTimeout(
        `https://api.telegram.org/bot${FEEDBACK_BOT_TOKEN}/setMyCommands`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ commands: BOT_COMMANDS }),
        },
        TG_TIMEOUT_MS,
      );
      console.log('[fb:setup] bot commands registered');
    } catch (e) {
      console.warn('[fb:setup] setMyCommands failed (non-critical):', e);
    }

    return NextResponse.json({ ok: true, webhookUrl, description: data.description });
  } catch (e) {
    console.error('[fb:setup] fetch error:', e);
    return NextResponse.json({ ok: false, error: String(e) }, { status: 500 });
  }
}
