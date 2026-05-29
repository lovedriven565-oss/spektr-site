import { streamText, createStreamableValue } from 'ai';
import { google } from '@ai-sdk/google';
import { createGoogleGenerativeAI } from '@ai-sdk/google';

const googleai = createGoogleGenerativeAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export const runtime = 'edge';
export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = await streamText({
    model: googleai('models/gemini-1.5-flash-latest'),
    messages,
  });

  return result.toTextStreamResponse();
}
