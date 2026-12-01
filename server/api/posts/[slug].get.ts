import { findDemoPost } from '../../utils/demo'
import { fetchPostBySlug } from '../../utils/producthunt'

export default defineEventHandler(async (event) => {
  const slug = String(getRouterParam(event, 'slug') || '')
  if (!slug) {
    throw createError({ statusCode: 400, statusMessage: '缺少应用标识' })
  }

  const config = useRuntimeConfig()
  const token = (config.productHuntToken || '').trim()

  if (!token) {
    const post = findDemoPost(slug)
    if (!post) {
      throw createError({ statusCode: 404, statusMessage: '未找到该应用' })
    }
    return { source: 'demo', demo: true, post }
  }

  try {
    const post = await fetchPostBySlug(slug, token)
    if (!post) {
      throw createError({ statusCode: 404, statusMessage: '未找到该应用' })
    }
    return { source: 'live', demo: false, post }
  } catch (err) {
    // 如果是主动抛出的 404 等 H3 错误，直接透传
    if ((err as { statusCode?: number })?.statusCode) throw err
    throw createError({
      statusCode: 502,
      statusMessage: '抓取 Product Hunt 数据失败',
      data: err instanceof Error ? err.message : String(err),
    })
  }
})
