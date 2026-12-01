<script setup lang="ts">
const today = computed(() => {
  const d = new Date()
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  const week = ['日', '一', '二', '三', '四', '五', '六'][d.getDay()]
  return `${y}年${m}月${day}日 星期${week}`
})
</script>

<template>
  <div class="page">
    <header class="site-header">
      <div class="container site-header__inner">
        <NuxtLink to="/" class="brand">
          <span class="brand__logo">P</span>
          <span>Product Hunt 中文榜</span>
          <span class="brand__sub">每日榜单 · 中英对照</span>
        </NuxtLink>
        <div class="header-spacer" />
        <span class="header-date">{{ today }}</span>
      </div>
    </header>

    <main class="container">
      <slot />
    </main>

    <footer class="site-footer">
      <div class="container">
        <p>数据来源：Product Hunt · 本站为第三方翻译展示，仅供学习交流</p>
      </div>
    </footer>
  </div>
</template>
