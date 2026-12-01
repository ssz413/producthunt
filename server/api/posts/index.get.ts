import { demoPosts } from '../../utils/demo'
import { fetchHomePosts } from '../../utils/producthunt'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const token = (config.productHuntToken || '').trim()

  // 未配置 Token 时返回演示数据，保证界面开箱即可预览
  if (!token) {
    return {
      source: 'demo',
      demo: true,
      posts: demoPosts,
      generatedAt: new Date().toISOString(),
    }
  }

  const query = getQuery(event)
  const first = Number(query.first) > 0 ? Number(query.first) : 30
  const date =
    typeof query.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(query.date)
      ? query.date
      : undefined

  try {
    const posts = await fetchHomePosts(token, first, date)
    return {
      source: 'live',
      demo: false,
      posts,
      date: date || null,
      generatedAt: new Date().toISOString(),
    }
  } catch (err) {
    throw createError({
      statusCode: 502,
      statusMessage: '抓取 Product Hunt 数据失败',
      data: err instanceof Error ? err.message : String(err),
    })
  }
})
