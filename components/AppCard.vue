<script setup lang="ts">
const props = defineProps<{
  post: Record<string, any>
  rank: number
}>()

const topics = computed<string[]>(() => {
  const edges = props.post?.topics?.edges || []
  return edges.map((e: any) => e?.node?.name).filter(Boolean)
})

function formatCount(n: number | undefined | null): string {
  if (n == null) return '0'
  if (n >= 10000) return `${(n / 1000).toFixed(0)}k`
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`
  return String(n)
}

const initial = computed(() => (props.post?.name || '?').charAt(0).toUpperCase())

const imgFailed = ref(false)
</script>

<template>
  <NuxtLink :to="`/posts/${post.slug}`" class="app-card">
    <div class="app-card__rank" :class="{ 'app-card__rank--top': rank <= 3 }">{{ rank }}</div>

    <img
      v-if="post.thumbnail?.url && !imgFailed"
      class="app-card__thumb"
      :src="post.thumbnail.url"
      :alt="post.name"
      loading="lazy"
      referrerpolicy="no-referrer"
      @error="imgFailed = true"
    />
    <div v-else class="app-card__thumb app-card__thumb--placeholder">{{ initial }}</div>

    <div class="app-card__body">
      <h3 class="app-card__name">{{ post.name }}</h3>

      <div class="app-card__tagline">
        <TranslatedText :text="post.tagline" />
      </div>

      <div class="app-card__meta">
        <span class="app-card__meta-item">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 4l8 13H4l8-13z" />
          </svg>
          {{ formatCount(post.votesCount) }}
        </span>
        <span class="app-card__meta-item">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          </svg>
          {{ formatCount(post.commentsCount) }}
        </span>

        <div v-if="topics.length" class="app-card__topics">
          <span v-for="t in topics.slice(0, 3)" :key="t" class="chip">{{ t }}</span>
        </div>
      </div>
    </div>
  </NuxtLink>
</template>
