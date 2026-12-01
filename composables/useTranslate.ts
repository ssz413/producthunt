import { ref } from 'vue'

// 模块级缓存，跨组件共享，避免重复翻译
const cache = new Map<string, string>()
const inflight = new Map<string, Promise<string>>()

interface TranslateResponse {
  translated: string
}

export function useTranslate() {
  const translating = ref(false)
  const translated = ref('')
  const error = ref('')

  async function translate(text: string) {
    const key = (text || '').trim()
    if (!key) return

    if (cache.has(key)) {
      translated.value = cache.get(key)!
      return
    }

    translating.value = true
    error.value = ''

    try {
      let promise = inflight.get(key)
      if (!promise) {
        promise = $fetch<TranslateResponse>('/api/translate', {
          method: 'POST',
          body: { text: key },
        })
          .then((res) => {
            const t = res.translated || ''
            cache.set(key, t)
            inflight.delete(key)
            return t
          })
          .catch((e) => {
            inflight.delete(key)
            throw e
          })
        inflight.set(key, promise)
      }
      translated.value = await promise
    } catch (e) {
      error.value = '翻译失败，请稍后重试'
    } finally {
      translating.value = false
    }
  }

  return { translating, translated, error, translate }
}
