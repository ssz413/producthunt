<script setup lang="ts">
const route = useRoute()
const slug = computed(() => String(route.params.slug))

const loading = ref(true)
const error = ref('')
const notFound = ref(false)
const demo = ref(false)
const post = ref<Record<string, any> | null>(null)
const imgFailed = ref(false)

const comments = computed(() => {
  const edges = post.value?.comments?.edges || []
  return edges.map((e: any) => e?.node).filter(Boolean)
})

const topics = computed<string[]>(() => {
  const edges = post.value?.topics?.edges || []
  return edges.map((e: any) => e?.node?.name).filter(Boolean)
})

const makers = computed(() => post.value?.makers || [])

const initial = computed(() => (post.value?.name || '?').charAt(0).toUpperCase())

function formatCount(n: number | undefined | null): string {
  if (n == null) return '0'
  if (n >= 10000) return `${(n / 1000).toFixed(0)}k`
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`
  return String(n)
}

function formatDate(iso?: string): string {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
}

async function load() {
  loading.value = true
  error.value = ''
  notFound.value = false
  imgFailed.value = false
  try {
    const res = await $fetch<{ post: Record<string, any>; demo?: boolean }>(
      `/api/posts/${slug.value}`,
    )
    post.value = res.post
    demo.value = Boolean(res.demo)
  } catch (e: any) {
    if (e?.statusCode === 404) {
      notFound.value = true
    } else {
      error.value = e?.data?.statusMessage || e?.statusMessage || '加载失败，请稍后重试'
    }
  } finally {
    loading.value = false
  }
}

onMounted(load)

useHead(() => ({
  title: post.value ? `${post.value.name} · Product Hunt 中文榜` : 'Product Hunt 中文榜',
}))
</script>

<template>
  <div class="detail">
    <NuxtLink to="/" class="back-link">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <polyline points="15 18 9 12 15 6" />
      </svg>
      返回榜单
    </NuxtLink>

    <div v-if="loading" class="state">
      <span class="spinner spinner--lg" />
      <div class="state__title">正在加载详情…</div>
    </div>

    <div v-else-if="notFound" class="state">
      <div class="state__title">未找到该应用</div>
      <div class="state__desc">该应用可能已下架或链接有误</div>
      <NuxtLink to="/" class="btn btn--primary">返回榜单</NuxtLink>
    </div>

    <div v-else-if="error" class="state">
      <div class="state__icon state__icon--error">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
          <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
          <line x1="12" y1="9" x2="12" y2="13" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      </div>
      <div class="state__title">加载失败</div>
      <div class="state__desc">{{ error }}</div>
      <button class="btn btn--primary" @click="load">重试</button>
    </div>

    <template v-else-if="post">
      <div v-if="demo" class="banner banner--demo">
        <svg class="banner__icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="16" x2="12" y2="12" />
          <line x1="12" y1="8" x2="12.01" y2="8" />
        </svg>
        <div>当前展示的是<strong>演示数据</strong>，配置 <code>PRODUCTHUNT_TOKEN</code> 后即可查看真实内容。</div>
      </div>

      <article class="detail-card">
        <header class="detail-header">
          <img
            v-if="post.thumbnail?.url && !imgFailed"
            class="detail-thumb"
            :src="post.thumbnail.url"
            :alt="post.name"
            referrerpolicy="no-referrer"
            @error="imgFailed = true"
          />
          <div v-else class="detail-thumb detail-thumb--placeholder">{{ initial }}</div>

          <div class="detail-head">
            <h1 class="detail-name">{{ post.name }}</h1>
            <div class="detail-tagline">
              <TranslatedText :text="post.tagline" />
            </div>

            <div class="detail-stats">
              <span class="detail-stat">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 4l8 13H4l8-13z" />
                </svg>
                {{ formatCount(post.votesCount) }} 票
              </span>
              <span class="detail-stat">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
                {{ formatCount(post.commentsCount) }} 评论
              </span>
              <span v-if="post.createdAt" class="detail-stat">{{ formatDate(post.createdAt) }}</span>
            </div>

            <div v-if="topics.length" class="detail-actions">
              <span v-for="t in topics" :key="t" class="chip">{{ t }}</span>
            </div>

            <div class="detail-actions">
              <a
                v-if="post.website || post.url"
                class="btn btn--primary"
                :href="post.website || post.url"
                target="_blank"
                rel="noopener noreferrer"
              >
                访问官网
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              </a>
            </div>
          </div>
        </header>

        <section class="detail-section">
          <h2 class="detail-section__title">产品介绍</h2>
          <TranslatedText :text="post.description" />
        </section>

        <section v-if="makers.length" class="detail-section">
          <h2 class="detail-section__title">创作者</h2>
          <div class="maker-list">
            <div v-for="m in makers" :key="m.id" class="maker">
              <div class="comment__avatar">{{ (m.name || '?').charAt(0).toUpperCase() }}</div>
              <div>
                <div class="comment__name">{{ m.name }}</div>
                <div v-if="m.headline" class="comment__headline">{{ m.headline }}</div>
              </div>
            </div>
          </div>
        </section>

        <section class="detail-section">
          <h2 class="detail-section__title">
            用户评论
            <span class="count-badge">{{ comments.length }}</span>
          </h2>

          <div v-if="comments.length" class="comment-list">
            <div v-for="c in comments" :key="c.id" class="comment">
              <div class="comment__head">
                <div class="comment__avatar">{{ (c.user?.name || '?').charAt(0).toUpperCase() }}</div>
                <div class="comment__who">
                  <div class="comment__name">{{ c.user?.name || '匿名用户' }}</div>
                  <div v-if="c.user?.headline" class="comment__headline">{{ c.user.headline }}</div>
                </div>
                <span class="comment__time">{{ formatDate(c.createdAt) }}</span>
              </div>
              <div class="comment__body">
                <TranslatedText :text="c.body" />
              </div>
            </div>
          </div>
          <div v-else class="state__desc">暂无评论</div>
        </section>
      </article>
    </template>
  </div>
</template>

<style scoped>
.maker-list {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}

.maker {
  display: flex;
  align-items: center;
  gap: 10px;
}
</style>
