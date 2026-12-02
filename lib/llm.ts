export const LLM_DEFAULT_BASE_URL = 'https://apihub.agnes-ai.com/v1';
export const LLM_DEFAULT_API_KEY =
  'sk-GUdpKQNIwwJSZQ5mYyrMnuCJBOwSbB73c2N6NcnNfk5LoKyq';

export interface ServerLlmConfig {
  baseUrl: string;
  apiKey: string;
  defaultModel: string;
}

export function getServerLlmConfig(): ServerLlmConfig {
  return {
    baseUrl: (process.env.LLM_BASE_URL || LLM_DEFAULT_BASE_URL).replace(/\/+$/, ''),
    apiKey: process.env.LLM_API_KEY || LLM_DEFAULT_API_KEY,
    defaultModel: process.env.LLM_MODEL || 'gpt-4o-mini',
  };
}

export async function createChatCompletion(params: {
  messages: { role: 'system' | 'user' | 'assistant'; content: string }[];
  model?: string;
  temperature?: number;
}): Promise<string> {
  const cfg = getServerLlmConfig();
  const res = await fetch(`${cfg.baseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${cfg.apiKey}`,
    },
    body: JSON.stringify({
      model: params.model || cfg.defaultModel,
      messages: params.messages,
      temperature: params.temperature ?? 0.4,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`大模型接口调用失败（${res.status}）：${errText}`);
  }

  const data = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  return data.choices?.[0]?.message?.content ?? '';
}
