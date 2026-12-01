<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    text: string
    showOriginal?: boolean
  }>(),
  {
    showOriginal: true,
  },
)

const { translating, translated, error, translate } = useTranslate()

onMounted(() => {
  if (props.text && props.text.trim()) {
    translate(props.text)
  }
})
</script>

<template>
  <div class="tt">
    <div v-if="showOriginal" class="tt__block tt__block--original">
      <div class="tt__label tt__label--en">原文 · EN</div>
      <div v-if="text && text.trim()" class="tt__text">{{ text }}</div>
      <div v-else class="tt__text" style="color: var(--text-muted)">暂无内容</div>
    </div>

    <div class="tt__block tt__block--translation">
      <div class="tt__label tt__label--zh">译文 · 中文</div>
      <div v-if="!text || !text.trim()" class="tt__text" style="color: var(--text-muted)">
        暂无内容
      </div>
      <div v-else-if="translating" class="tt__loading">
        <span class="spinner" />翻译中…
      </div>
      <div v-else-if="error" class="tt__error">{{ error }}</div>
      <div v-else class="tt__text">{{ translated }}</div>
    </div>
  </div>
</template>
