import { htmlToText } from './html'

const GOOGLE_ENDPOINT = 'https://translate.googleapis.com/translate_a/single'
const MYMEMORY_ENDPOINT = 'https://api.mymemory.translated.net/get'

/**
 * 按句子边界将长文本切分为若干块，避免单次请求 URL 过长。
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

async function translateViaGoogle(text: string): Promise<string> {
  const url = `${GOOGLE_ENDPOINT}?client=gtx&sl=en&tl=zh-CN&dt=t&q=${encodeURIComponent(text)}`
  const res = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; PH-CN/1.0)' },
  })
  if (!res.ok) throw new Error(`Google translate HTTP ${res.status}`)
  const json = await res.json()
  const segments = Array.isArray(json?.[0]) ? json[0] : []
  const translated = segments.map((seg: unknown) => (Array.isArray(seg) ? seg[0] : '')).join('')
  if (!translated) throw new Error('Google translate 返回空结果')
  return translated
}

async function translateViaMyMemory(text: string): Promise<string> {
  const url = `${MYMEMORY_ENDPOINT}?q=${encodeURIComponent(text)}&langpair=en|zh-CN`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`MyMemory HTTP ${res.status}`)
  const json = await res.json()
  const translated = json?.responseData?.translatedText
  if (!translated) throw new Error('MyMemory 返回空结果')
  return translated
}

async function translateChunk(text: string): Promise<string> {
  try {
    return await translateViaGoogle(text)
  } catch {
    // 回退到 MyMemory
    return await translateViaMyMemory(text)
  }
}

/**
 * 将英文文本翻译为中文。会先去除 HTML 标签，并对长文本分块翻译。
 */
export async function translateToZh(text: string): Promise<string> {
  const cleaned = htmlToText(text).trim()
  if (!cleaned) return ''

  const chunks = chunkText(cleaned)
  const results: string[] = []
  for (const chunk of chunks) {
    results.push(await translateChunk(chunk))
  }
  return results.join('').trim()
}
