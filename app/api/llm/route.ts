import { NextRequest, NextResponse } from 'next/server';
import { createChatCompletion, getServerLlmConfig } from '@/lib/llm';

export async function GET() {
  const cfg = getServerLlmConfig();
  return NextResponse.json({
    configured: Boolean(cfg.baseUrl && cfg.apiKey),
    baseUrl: cfg.baseUrl,
    defaultModel: cfg.defaultModel,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      prompt?: string;
      systemPrompt?: string;
      model?: string;
    };

    if (!body.prompt || typeof body.prompt !== 'string') {
      return NextResponse.json(
        { error: '请提供有效的 prompt 参数。' },
        { status: 400 }
      );
    }

    const messages: { role: 'system' | 'user' | 'assistant'; content: string }[] = [];
    if (body.systemPrompt) {
      messages.push({ role: 'system', content: body.systemPrompt });
    }
    messages.push({ role: 'user', content: body.prompt });

    const text = await createChatCompletion({
      messages,
      model: body.model,
    });

    return NextResponse.json({ text });
  } catch (err) {
    const message = err instanceof Error ? err.message : '服务器大模型请求异常';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
