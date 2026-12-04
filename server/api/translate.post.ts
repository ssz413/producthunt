import { translateToZh } from '../utils/translate'

export default defineEventHandler(async (event) => {
  const body = await readBody<{ text?: string }>(event)
  const text = typeof body?.text === 'string' ? body.text : ''

  if (!text.trim()) {
    throw createError({ statusCode: 400, statusMessage: '缺少需要翻译的文本' })
  }

  try {
    const translated = await translateToZh(event, text)
    return { translated }
  } catch (err) {
    throw createError({
      statusCode: 502,
      statusMessage: '翻译失败，请稍后重试',
      data: err instanceof Error ? err.message : String(err),
    })
  }
})
