// https://nuxt.com/docs/api/configuration/nuxt-config
const X_IDE_SPACE_KEY = process.env.X_IDE_SPACE_KEY || ''
const X_IDE_SPACE_REGION = process.env.X_IDE_SPACE_REGION || ''
const X_IDE_SPACE_HOST = process.env.X_IDE_SPACE_HOST || ''
const host = X_IDE_SPACE_KEY
  ? `${X_IDE_SPACE_KEY}--3000.${X_IDE_SPACE_REGION}.${X_IDE_SPACE_HOST}`
  : 'http://localhost:3000'

export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',

  // 以 Cloudflare Workers 作为部署目标
  nitro: {
    preset: 'cloudflare_module',
  },

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      title: 'Product Hunt 中文榜',
      htmlAttrs: { lang: 'zh-CN' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: '每日抓取 Product Hunt 首页应用排行榜，并将应用简介、详细描述与用户回复翻译为中文。',
        },
      ],
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
    },
  },

  runtimeConfig: {
    // 私有配置：仅在服务端可读，用于访问 Product Hunt GraphQL API
    // Cloudflare 部署时推荐通过 `wrangler secret put NUXT_PRODUCT_HUNT_TOKEN` 注入
    productHuntToken: process.env.NUXT_PRODUCT_HUNT_TOKEN || process.env.PRODUCTHUNT_TOKEN || '',
    public: {
      baseUrl: host,
    },
  },

  vite: {
    server: {
      port: 3000,
      strictPort: false, // 允许端口被占用时自动切换
      host: '0.0.0.0', // 绑定到所有网络接口
      allowedHosts: true, // 允许所有主机访问（Cloud Studio 预览域名动态变化）
      cors: true,
    },
  },
})
