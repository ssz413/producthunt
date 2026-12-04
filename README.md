# Product Hunt 中文榜

一个基于 Nuxt 3 的网站，打开后自动抓取 **Product Hunt 当日首页应用排行榜**，将应用简介、详细描述与用户回复翻译为中文，并以「原文 / 译文」对照的方式清晰展示。

## 功能特性

- 自动抓取 Product Hunt 当日首页热门应用排行榜
- 应用简介（tagline）、详细描述、用户评论均翻译为中文
- 界面清晰区分「原文（EN）」与「译文（中文）」
- 加载状态提示、异常处理与重试、未配置 Token 时的演示数据回退
- 响应式布局，桌面端与移动端均友好

## 快速开始

```bash
# 安装依赖
yarn install

# 开发模式运行（默认 http://localhost:3000）
yarn dev
```

## 配置 Product Hunt API Token

Product Hunt 官方 GraphQL API 需要鉴权。免费获取开发者 Token（非商用）：

1. 打开 [Product Hunt API Dashboard](https://www.producthunt.com/v2/oauth/applications) 并登录；
2. 创建一个 Application；
3. 复制生成的 **API Token / Developer Token**；
4. 复制 `.env.example` 为 `.env`，并填入 Token：

```bash
cp .env.example .env
# 编辑 .env：
# PRODUCTHUNT_TOKEN=你的token
```

> 未配置 Token 时，网站会自动展示**演示数据**并在页面上给出提示，方便你在无密钥情况下预览完整界面。

## 部署到 Cloudflare

项目使用 Nitro 的 `cloudflare_module` preset，构建产物为 Cloudflare Worker；静态资源通过 `ASSETS` 绑定提供，翻译使用 Cloudflare 托管的 Workers AI 模型 `@cf/meta/m2m100-1.2b`（英文 → 中文）。

```bash
# 1. 安装依赖
yarn install

# 2. 登录 Cloudflare
npx wrangler login

# 3. （可选）注入 Product Hunt Token 作为 Worker Secret
npx wrangler secret put NUXT_PRODUCT_HUNT_TOKEN

# 4. 构建并部署
yarn deploy
```

- AI 绑定已在 [wrangler.jsonc](./wrangler.jsonc) 中声明为 `AI`，服务端通过 `event.context.cloudflare.env.AI` 调用。
- 本地联调可用 `yarn preview`（等价于 `wrangler dev`），该命令会加载 AI 绑定；直接 `yarn dev` 时没有 AI 绑定，翻译接口会返回错误。
- CI 环境可通过 `CLOUDFLARE_API_TOKEN` 与 `CLOUDFLARE_ACCOUNT_ID` 环境变量无交互部署。

## 项目结构

```
├── pages/
│   ├── index.vue            # 首页：当日排行榜列表
│   └── posts/[slug].vue     # 详情页：详细描述 + 用户评论
├── components/
│   ├── AppCard.vue          # 榜单卡片
│   └── TranslatedText.vue   # 原文/译文对照组件
├── composables/
│   └── useTranslate.ts      # 前端翻译缓存与请求封装
├── layouts/
│   └── default.vue          # 全局布局
├── server/
│   ├── api/
│   │   ├── posts/index.get.ts   # GET  /api/posts（榜单）
│   │   ├── posts/[slug].get.ts  # GET  /api/posts/:slug（详情）
│   │   └── translate.post.ts    # POST /api/translate（翻译）
│   └── utils/                   # Product Hunt 抓取、翻译、演示数据
├── assets/css/main.css      # 全局样式
└── wrangler.jsonc           # Cloudflare Workers 部署配置（AI / ASSETS 绑定）
```

## 技术说明

- 数据源：Product Hunt GraphQL API v2（`https://api.producthunt.com/v2/api/graphql`）
- 翻译：Cloudflare Workers AI 托管模型 `@cf/meta/m2m100-1.2b`，英文翻译为中文，长文本自动分块
- 部署：Nitro `cloudflare_module` preset + Wrangler，服务端 API 路由在 Worker 中运行，前端通过缓存避免重复翻译

> 本网站为第三方翻译展示，数据版权归 Product Hunt 所有，仅供学习交流使用。
