<script setup lang="ts">
interface PostItem {
  id: string
  slug: string
  name: string
  tagline: string
  url?: string
  website?: string
  votesCount?: number
  commentsCount?: number
  thumbnail?: { url?: string }
  topics?: { edges?: { node?: { name?: string } }[] }
  [key: string]: unknown
}

function toLocalDateString(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function formatDisplayDate(dateStr: string): string {
  const [y, m, d] = dateStr.split('-')
  return `${y}年${Number(m)}月${Number(d)}日`
}

const todayStr = toLocalDateString(new Date())
const selectedDate = ref(todayStr)
const isToday = computed(() => selectedDate.value === todayStr)
const displayDate = computed(() => formatDisplayDate(selectedDate.value))

const loading = ref(true)
const error = ref('')
const demo = ref(false)
const posts = ref<PostItem[]>([])

let requestSeq = 0

async function load() {
  const seq = ++requestSeq
  loading.value = true
  error.value = ''
  try {
    const params: Record<string, string> = {}
    if (!isToday.value) params.date = selectedDate.value

    const res = await $fetch<{ posts: PostItem[]; demo?: boolean }>('/api/posts', { params })
    if (seq !== requestSeq) return
    posts.value = res.posts || []
    demo.value = Boolean(res.demo)
  } catch (e: any) {
    if (seq !== requestSeq) return
    error.value = e?.data?.statusMessage || e?.statusMessage || '加载失败，请稍后重试'
  } finally {
    if (seq === requestSeq) loading.value = false
  }
}

function resetToday() {
  selectedDate.value = todayStr
  load()
}

onMounted(load)
</script>

<template>
  <div>
    <div class="hero">
      <div class="hero__row">
        <div>
          <h1 class="hero__title">
            <span v-if="isToday">今日</span>
            <span v-else>{{ displayDate }}</span>
            <span class="accent">Product Hunt</span> 热门应用
          </h1>
          <p class="hero__subtitle">自动抓取当日首页排行榜，简介、详细描述与用户回复均已翻译为中文</p>
        </div>
      </div>

      <div class="toolbar">
        <div class="date-picker">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <input v-model="selectedDate" type="date" :max="todayStr" aria-label="选择日期" @change="load" />
          <button v-if="!isToday" class="btn btn--sm" @click="resetToday">回到今天</button>
        </div>

        <button class="btn" :disabled="loading" aria-label="刷新榜单" @click="load">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <polyline points="23 4 23 10 17 10" />
            <polyline points="1 20 1 14 7 14" />
            <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
          </svg>
          刷新
        </button>
      </div>
    </div>

    <div v-if="demo" class="banner banner--demo">
      <svg class="banner__icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="16" x2="12" y2="12" />
        <line x1="12" y1="8" x2="12.01" y2="8" />
      </svg>
      <div>
        当前未配置 Product Hunt API Token，展示的是<strong>演示数据</strong>（不随日期变化）。配置
        <code>PRODUCTHUNT_TOKEN</code> 环境变量后即可抓取真实榜单（获取方式见 README）。
      </div>
    </div>

    <div v-if="loading" class="state">
      <span class="spinner spinner--lg" />
      <div class="state__title">正在抓取榜单…</div>
      <div class="state__desc">正在加载{{ isToday ? '今日' : displayDate }}的热门应用并翻译简介</div>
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

    <div v-else-if="posts.length === 0" class="state">
      <div class="state__title">暂无数据</div>
      <div class="state__desc">{{ displayDate }}暂无上榜应用，请尝试其他日期</div>
      <button class="btn" @click="resetToday">回到今天</button>
    </div>

    <ol v-else class="rank-list">
      <li v-for="(post, index) in posts" :key="post.id || post.slug">
        <AppCard :post="post" :rank="index + 1" />
      </li>
    </ol>
  </div>
</template>

<style scoped>
.hero__row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
}

.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 18px;
}

.date-picker {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--text-secondary);
}

.date-picker input[type='date'] {
  height: 38px;
  padding: 0 12px;
  border: 1px solid var(--border);
  border-radius: 10px;
  font-size: 14px;
  color: var(--text);
  background: var(--surface);
  font-family: inherit;
  cursor: pointer;
  transition: border-color 0.15s ease;
}

.date-picker input[type='date']:focus {
  outline: none;
  border-color: var(--ph-orange);
}

@media (max-width: 640px) {
  .hero__row {
    align-items: flex-start;
    flex-direction: column;
  }

  .toolbar {
    align-items: stretch;
    flex-direction: column;
  }

  .date-picker {
    flex-wrap: wrap;
  }

  .date-picker input[type='date'] {
    flex: 1;
    min-width: 140px;
  }
}
</style>
