import { htmlToText } from './html'

const GRAPHQL_ENDPOINT = 'https://api.producthunt.com/v2/api/graphql'

interface GraphQLError {
  message?: string
  error?: string
  error_description?: string
}

async function graphqlRequest<T>(
  query: string,
  variables: Record<string, unknown>,
  token: string,
): Promise<T> {
  const res = await fetch(GRAPHQL_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ query, variables }),
  })

  const json = await res.json().catch(() => null)

  if (!res.ok || json?.errors?.length) {
    const errors: GraphQLError[] = json?.errors || []
    const message =
      errors.map((e) => e.message || e.error_description || e.error || 'Unknown error').join('; ') ||
      `Product Hunt HTTP ${res.status}`
    throw new Error(message)
  }

  if (!json?.data) {
    throw new Error('Product Hunt 返回了空数据')
  }

  return json.data as T
}

export interface PHComment {
  id: string
  body: string
  votesCount: number
  createdAt: string
  user: { name: string; username: string; headline: string | null }
}

export interface PHPost {
  id: string
  slug: string
  name: string
  tagline: string
  description: string
  url: string
  website: string
  votesCount: number
  commentsCount: number
  createdAt?: string
  thumbnail?: { url: string }
  topics?: { edges: { node: { name: string } }[] }
  makers?: { id: string; name: string; username: string; headline: string }[]
  comments?: { edges: { node: PHComment }[] }
}

/** 将详情描述与评论的 HTML 转为纯文本，统一返回结构 */
function normalizePost(post: PHPost): PHPost {
  return {
    ...post,
    description: htmlToText(post.description),
    comments: post.comments
      ? {
          edges: post.comments.edges.map((e) => ({
            node: { ...e.node, body: htmlToText(e.node.body) },
          })),
        }
      : undefined,
  }
}

const LIST_FIELDS = `
          id
          slug
          name
          tagline
          url
          website
          votesCount
          commentsCount
          thumbnail { url }
          topics { edges { node { name } } }
`

const LIST_QUERY = `
  query HomePosts($first: Int) {
    posts(first: $first, featured: true, order: RANKING) {
      edges {
        node {
${LIST_FIELDS}
        }
      }
    }
  }
`

const LIST_QUERY_BY_DATE = `
  query HomePostsByDate($first: Int, $postedAfter: DateTime!, $postedBefore: DateTime!) {
    posts(first: $first, postedAfter: $postedAfter, postedBefore: $postedBefore, order: VOTES) {
      edges {
        node {
${LIST_FIELDS}
        }
      }
    }
  }
`

const DETAIL_QUERY = `
  query PostDetail($slug: String!) {
    post(slug: $slug) {
      id
      slug
      name
      tagline
      description
      url
      website
      votesCount
      commentsCount
      createdAt
      thumbnail { url }
      topics { edges { node { name } } }
      makers { id name username headline }
      comments(first: 50) {
        edges {
          node {
            id
            body
            votesCount
            createdAt
            user { name username headline }
          }
        }
      }
    }
  }
`

/** 计算某一天（UTC）的起止时间，用于按发布日期过滤 */
function utcDayRange(date: string): { after: string; before: string } {
  const after = `${date}T00:00:00.000Z`
  const start = new Date(after)
  start.setUTCDate(start.getUTCDate() + 1)
  return { after, before: start.toISOString() }
}

/**
 * 抓取首页热门应用。
 * - 未传 date：当前首页精选（featured + RANKING）
 * - 传 date：按该日期的发布日期过滤，并按票数（VOTES）排序
 */
export async function fetchHomePosts(token: string, first = 30, date?: string): Promise<PHPost[]> {
  if (date) {
    const { after, before } = utcDayRange(date)
    const data = await graphqlRequest<{ posts: { edges: { node: PHPost }[] } }>(
      LIST_QUERY_BY_DATE,
      { first, postedAfter: after, postedBefore: before },
      token,
    )
    return data.posts.edges.map((e) => e.node)
  }

  const data = await graphqlRequest<{ posts: { edges: { node: PHPost }[] } }>(
    LIST_QUERY,
    { first },
    token,
  )
  return data.posts.edges.map((e) => e.node)
}

export async function fetchPostBySlug(slug: string, token: string): Promise<PHPost | null> {
  const data = await graphqlRequest<{ post: PHPost | null }>(DETAIL_QUERY, { slug }, token)
  return data.post ? normalizePost(data.post) : null
}
