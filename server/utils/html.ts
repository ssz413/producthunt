/**
 * 将 HTML 片段转换为纯文本，用于翻译输入与纯文本展示。
 * 处理常见块级标签换行、去除其余标签并解码实体。
 */
export function htmlToText(html: string | null | undefined): string {
  if (!html) return ''
  let text = html
  // 块级元素与常见换行标签转成换行
  text = text.replace(/<\s*(br|hr)\s*\/?\s*>/gi, '\n')
  text = text.replace(/<\s*\/\s*(p|div|li|h[1-6]|blockquote|section|tr)\s*>/gi, '\n')
  text = text.replace(/<\s*(p|div|li|h[1-6]|blockquote|section)\s*[^>]*>/gi, '\n')
  // 去除所有剩余标签
  text = text.replace(/<[^>]+>/g, '')
  // 解码常见 HTML 实体
  const entities: Record<string, string> = {
    '&amp;': '&',
    '&lt;': '<',
    '&gt;': '>',
    '&quot;': '"',
    '&#39;': "'",
    '&apos;': "'",
    '&nbsp;': ' ',
    '&hellip;': '…',
    '&mdash;': '—',
    '&ndash;': '–',
    '&rsquo;': '’',
    '&lsquo;': '‘',
    '&ldquo;': '“',
    '&rdquo;': '”',
  }
  text = text.replace(/&[a-zA-Z#0-9]+;/g, (m) => entities[m] || m)
  // 折叠多余空白与空行
  text = text
    .split('\n')
    .map((line) => line.replace(/\s+/g, ' ').trim())
    .filter((line, i, arr) => line !== '' || (i > 0 && arr[i - 1] !== ''))
    .join('\n')
    .trim()
  return text
}
