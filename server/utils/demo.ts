import type { PHPost } from './producthunt'

/**
 * 演示数据：当未配置 Product Hunt Token 时使用，
 * 方便在无密钥的情况下预览完整界面效果。
 */
export const demoPosts: PHPost[] = [
  {
    id: 'demo-1',
    slug: 'notion-ai',
    name: 'Notion AI',
    tagline: 'Your connected AI workspace, right where you write',
    description:
      'Notion AI brings the power of large language models directly into your notes, docs, and wikis. Ask questions, summarize long threads, draft emails, and generate action items without ever leaving your workspace. It understands the context of your entire knowledge base, so answers are grounded in your own content.\n\nWith one click you can turn messy notes into structured documents, translate content across languages, and extract key insights from meeting notes. Notion AI is available across every device and keeps your data private and secure.',
    url: 'https://www.notion.so/product/ai',
    website: 'https://www.notion.so',
    votesCount: 2841,
    commentsCount: 213,
    createdAt: '2026-12-01T08:00:00Z',
    thumbnail: { url: 'https://ph-files.imgix.net/notion.png' },
    topics: {
      edges: [
        { node: { name: 'Productivity' } },
        { node: { name: 'Artificial Intelligence' } },
      ],
    },
    makers: [
      { id: 'm1', name: 'Ivan Zhao', username: 'ivanhzhao', headline: 'Co-founder @ Notion' },
    ],
    comments: {
      edges: [
        {
          node: {
            id: 'c1',
            body: 'This is a game changer for how I organize research. The context-aware Q&A feels like magic.',
            votesCount: 48,
            createdAt: '2026-12-01T09:10:00Z',
            user: { name: 'Sarah K.', username: 'sarahk', headline: 'Product Manager' },
          },
        },
        {
          node: {
            id: 'c2',
            body: 'Love that it works across docs and wikis. Would love to see better support for spreadsheets next!',
            votesCount: 19,
            createdAt: '2026-12-01T10:22:00Z',
            user: { name: 'Minh T.', username: 'minht', headline: 'Indie Hacker' },
          },
        },
        {
          node: {
            id: 'c3',
            body: 'Congrats on the launch team! The summarization feature alone is worth it.',
            votesCount: 31,
            createdAt: '2026-12-01T11:05:00Z',
            user: { name: 'Elena R.', username: 'elenar', headline: 'Designer' },
          },
        },
      ],
    },
  },
  {
    id: 'demo-2',
    slug: 'linear-mobile',
    name: 'Linear Mobile',
    tagline: 'The issue tracker your team will actually enjoy using',
    description:
      'Linear Mobile brings a delightful, lightning-fast issue tracking experience to your phone. Triage issues, review pull requests, and keep projects moving while you are away from your desk. Offline-first sync means your work is always up to date, and keyboard-first navigation keeps everything fast.\n\nThe redesigned inbox lets you batch through notifications in seconds, and push notifications for mentions ensure you never miss a critical bug report.',
    url: 'https://linear.app/download',
    website: 'https://linear.app',
    votesCount: 1932,
    commentsCount: 156,
    createdAt: '2026-12-01T08:00:00Z',
    thumbnail: { url: 'https://ph-files.imgix.net/linear.png' },
    topics: {
      edges: [
        { node: { name: 'Developer Tools' } },
        { node: { name: 'Productivity' } },
      ],
    },
    makers: [
      { id: 'm2', name: 'Karri Saarinen', username: 'karri', headline: 'Co-founder @ Linear' },
    ],
    comments: {
      edges: [
        {
          node: {
            id: 'c4',
            body: 'The animations are so smooth, it is honestly more pleasant than the desktop app.',
            votesCount: 62,
            createdAt: '2026-12-01T09:30:00Z',
            user: { name: 'Diego M.', username: 'diegom', headline: 'Engineer' },
          },
        },
        {
          node: {
            id: 'c5',
            body: 'Offline mode is exactly what I needed for commuting. Great work!',
            votesCount: 27,
            createdAt: '2026-12-01T10:00:00Z',
            user: { name: 'Priya S.', username: 'priyas', headline: 'Tech Lead' },
          },
        },
      ],
    },
  },
  {
    id: 'demo-3',
    slug: 'arc-browser-2',
    name: 'Arc Browser',
    tagline: 'A calmer, more personal internet',
    description:
      'Arc reimagines the web browser around your spaces, tabs, and focus. Automatically organize tabs into Spaces, clean up clutter with Arc Max AI features, and use Boosts to customize any website. Arc keeps your most important work front and center while tucking away the noise.\n\nWith a redesigned sidebar and command bar, everything is one keystroke away. Arc syncs securely across devices so your spaces follow you everywhere.',
    url: 'https://arc.net',
    website: 'https://arc.net',
    votesCount: 4110,
    commentsCount: 342,
    createdAt: '2026-12-01T08:00:00Z',
    thumbnail: { url: 'https://ph-files.imgix.net/arc.png' },
    topics: {
      edges: [
        { node: { name: 'Web App' } },
        { node: { name: 'Productivity' } },
      ],
    },
    makers: [
      { id: 'm3', name: 'Josh Miller', username: 'joshm', headline: 'CEO @ The Browser Company' },
    ],
    comments: {
      edges: [
        {
          node: {
            id: 'c6',
            body: 'Switched from Chrome a month ago and I can never go back. Spaces are a revelation.',
            votesCount: 88,
            createdAt: '2026-12-01T09:00:00Z',
            user: { name: 'Tom W.', username: 'tomw', headline: 'Founder' },
          },
        },
        {
          node: {
            id: 'c7',
            body: 'The command bar is the fastest way to navigate. Would love more Boosts templates.',
            votesCount: 15,
            createdAt: '2026-12-01T10:45:00Z',
            user: { name: 'Ana L.', username: 'anal', headline: 'Marketer' },
          },
        },
      ],
    },
  },
  {
    id: 'demo-4',
    slug: 'raycast-ai',
    name: 'Raycast AI',
    tagline: 'A superpowered command bar for your Mac',
    description:
      'Raycast AI turns your command bar into an AI assistant. Translate text, summarize links, fix grammar, and generate code snippets without switching apps. Chat with your tools, automate repetitive workflows, and build custom commands with a rich extension ecosystem.\n\nIt is blazing fast, respects your privacy, and integrates with the apps you already use every day.',
    url: 'https://www.raycast.com/ai',
    website: 'https://www.raycast.com',
    votesCount: 2450,
    commentsCount: 198,
    createdAt: '2026-12-01T08:00:00Z',
    thumbnail: { url: 'https://ph-files.imgix.net/raycast.png' },
    topics: {
      edges: [
        { node: { name: 'Artificial Intelligence' } },
        { node: { name: 'Developer Tools' } },
      ],
    },
    makers: [
      { id: 'm4', name: 'Thomas Paul Mann', username: 'thomaspaul', headline: 'Co-founder @ Raycast' },
    ],
    comments: {
      edges: [
        {
          node: {
            id: 'c8',
            body: 'Replaced half a dozen utilities on my Mac. The AI commands are incredibly handy.',
            votesCount: 54,
            createdAt: '2026-12-01T09:20:00Z',
            user: { name: 'James B.', username: 'jamesb', headline: 'Developer' },
          },
        },
      ],
    },
  },
  {
    id: 'demo-5',
    slug: 'granola-ai',
    name: 'Granola',
    tagline: 'AI-powered notes that write themselves',
    description:
      'Granola listens to your meetings and transforms them into clean, structured notes. Highlight what matters, get action items automatically, and share summaries with your team. It works with all major meeting platforms and never records without your consent.\n\nThe notes are fully editable, so you stay in control while saving hours every week.',
    url: 'https://www.granola.ai',
    website: 'https://www.granola.ai',
    votesCount: 1210,
    commentsCount: 97,
    createdAt: '2026-12-01T08:00:00Z',
    thumbnail: { url: 'https://ph-files.imgix.net/granola.png' },
    topics: {
      edges: [
        { node: { name: 'Artificial Intelligence' } },
        { node: { name: 'Productivity' } },
      ],
    },
    makers: [
      { id: 'm5', name: 'Chris Pedregal', username: 'chrispedregal', headline: 'Founder @ Granola' },
    ],
    comments: {
      edges: [
        {
          node: {
            id: 'c9',
            body: 'This saves me at least two hours a week of note-taking. Incredible product.',
            votesCount: 40,
            createdAt: '2026-12-01T09:40:00Z',
            user: { name: 'Grace H.', username: 'graceh', headline: 'Consultant' },
          },
        },
      ],
    },
  },
]

export function findDemoPost(slug: string): PHPost | null {
  return demoPosts.find((p) => p.slug === slug) || null
}
