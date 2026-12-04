import type { H3Event } from 'h3'
import { htmlToText } from './html'

// Cloudflare 托管的翻译模型
const MODEL = '@cf/meta/m2m100-1.2b'

interface AiBinding {
  run<T = { translated_text?: string }>(
    model: string,
    inputs: Record<string, unknown>,
  ): Promise<T>
}

/**
 * 从请求上下文中获取 Cloudflare Workers AI 绑定。
 * 该绑定由 wrangler.jsonc 中的 `ai.binding = "AI"` 注入。
 */
function getAiBinding(event: H3Event): AiBinding {
  const ai = (event.context.cloudflare as { env?: { AI?: AiBinding } } | undefined)?.env?.AI
  if (!ai) {
    throw new Error(
      '未检测到 Cloudflare Workers AI 绑定（AI），请通过 Wrangler 部署或在提供 AI 绑定的环境中运行',
    )
  }
  return ai
}

/**
 * 按句子边界将长文本切分为若干块，避免超出模型单次输入长度。
 */
function chunkText(text: string, maxLength = 1500): string[] {
  if (text.length <= maxLength) return [text]

  const sentences = text.split(/(?<=[.!?。！？\n])\s*/)
  const chunks: string[] = []
  let current = ''

  for (const sentence of sentences) {
    if ((current + sentence).length > maxLength && current) {
      chunks.push(current)
      current = sentence
    } else {
      current += sentence
    }
  }
  if (current) chunks.push(current)
  return chunks
}

async function translateChunk(ai: AiBinding, text: string): Promise<string> {
  const res = await ai.run(MODEL, {
    text,
    source_lang: 'english',
    target_lang: 'chinese',
  })

  const translated = res?.translated_text
  if (typeof translated !== 'string' || !translated.trim()) {
    throw new Error('Workers AI 返回空结果')
  }
  return translated
}

/**
 * 将英文文本翻译为中文。会先去除 HTML 标签，并对长文本分块逐段翻译。
 */
export async function translateToZh(event: H3Event, text: string): Promise<string> {
  const cleaned = htmlToText(text).trim()
  if (!cleaned) return ''

  const ai = getAiBinding(event)
  const chunks = chunkText(cleaned)
  const results: string[] = []
  for (const chunk of chunks) {
    results.push(await translateChunk(ai, chunk))
  }
  return results.join('').trim()
}
