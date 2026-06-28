/// <reference types="@cloudflare/workers-types" />
import { NextResponse } from 'next/server';
import { FEEDBACK_BOT_TOKEN, FEEDBACK_CHAT_ID, FEEDBACK_WEBHOOK_SECRET } from '../_bot/config';

export const runtime = 'edge';

export async function GET(): Promise<NextResponse> {
  return NextResponse.json({
    ok: true,
    feedback: {
      hasToken: !!FEEDBACK_BOT_TOKEN,
      hasChatId: !!FEEDBACK_CHAT_ID,
      hasSecret: !!FEEDBACK_WEBHOOK_SECRET,
    },
  });
}
