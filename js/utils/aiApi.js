/**
 * SiliconFlow (OpenAI 兼容) 对话 API
 * POST https://api.siliconflow.cn/v1/chat/completions
 * 仅支持 DeepSeek 系列模型
 */
const AI_API_URL = "https://api.siliconflow.cn/v1/chat/completions";
const AI_API_KEY_STORAGE = "luckyAiApiKey";
const AI_MODEL_STORAGE = "luckyAiModel";
const AI_MODELS = [
  { id: "deepseek-ai/DeepSeek-V3", label: "DeepSeek-V3" },
  { id: "deepseek-ai/DeepSeek-R1", label: "DeepSeek-R1" },
];
const AI_DEFAULT_MODEL = "deepseek-ai/DeepSeek-V3";

export { AI_MODELS };

export function getAiModel() {
  const stored = localStorage.getItem(AI_MODEL_STORAGE);
  if (AI_MODELS.some((m) => m.id === stored)) return stored;
  return AI_DEFAULT_MODEL;
}

export function setAiModel(modelId) {
  if (AI_MODELS.some((m) => m.id === modelId)) {
    localStorage.setItem(AI_MODEL_STORAGE, modelId);
    return true;
  }
  return false;
}

export function getAiApiKey() {
  return localStorage.getItem(AI_API_KEY_STORAGE) || "";
}

export function setAiApiKey(key) {
  if (key && typeof key === "string") {
    localStorage.setItem(AI_API_KEY_STORAGE, key.trim());
    return true;
  }
  return false;
}

export function hasAiApiKey() {
  return !!getAiApiKey();
}

/**
 * 发送对话请求（非流式）
 * @param {Array<{role:string,content:string}>} messages
 * @returns {Promise<string>} 助手回复文本
 */
export async function chat(messages, options = {}) {
  const key = getAiApiKey();
  if (!key) throw new Error("请先在 AI 助手中填写 API Key");

  const res = await fetch(AI_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({
      model: options.model || getAiModel(),
      messages: messages.slice(-10),
      stream: false,
      max_tokens: options.max_tokens ?? 4096,
      temperature: options.temperature ?? 0.7,
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`API 错误 ${res.status}: ${err.slice(0, 200)}`);
  }

  const data = await res.json();
  const content = data?.choices?.[0]?.message?.content ?? "";
  return content.trim();
}

/**
 * 流式对话：逐 chunk 回调，返回完整回复
 * @param {Array<{role:string,content:string}>} messages
 * @param {{ onChunk: (delta: string, full: string) => void } & object} options
 * @returns {Promise<string>} 完整回复文本
 */
export async function chatStream(messages, options = {}) {
  const key = getAiApiKey();
  if (!key) throw new Error("请先在 AI 助手中填写 API Key");

  const res = await fetch(AI_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({
      model: options.model || getAiModel(),
      messages: messages.slice(-10),
      stream: true,
      max_tokens: options.max_tokens ?? 4096,
      temperature: options.temperature ?? 0.7,
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`API 错误 ${res.status}: ${err.slice(0, 200)}`);
  }

  const onChunk = options.onChunk || (() => {});
  let full = "";
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() || "";
    for (const line of lines) {
      if (line.startsWith("data: ")) {
        const data = line.slice(6);
        if (data === "[DONE]") continue;
        try {
          const obj = JSON.parse(data);
          const delta = obj?.choices?.[0]?.delta?.content;
          if (typeof delta === "string") {
            full += delta;
            onChunk(delta, full);
          }
        } catch (_) {}
      }
    }
  }
  if (buffer.startsWith("data: ")) {
    const data = buffer.slice(6).trim();
    if (data && data !== "[DONE]") {
      try {
        const obj = JSON.parse(data);
        const delta = obj?.choices?.[0]?.delta?.content;
        if (typeof delta === "string") {
          full += delta;
          onChunk(delta, full);
        }
      } catch (_) {}
    }
  }
  return full.trim();
}

/** 单词表矫正专用：请求 AI 返回修正后的 JSON 数组 */
export const WORD_CORRECT_SYSTEM = `你是小学英语单词表矫正助手。用户会发来一组单词（可能含 OCR 乱码），格式为每行：英文 / 音标 / 中文。
请逐条检查并修正：
1. 英文：纠正拼写，去除乱码
2. 音标：统一为 /xxx/ 格式
3. 中文：纠正错别字

只输出修正后的列表，每行格式：英文 /音标/ 中文
不要输出其他说明。`;
