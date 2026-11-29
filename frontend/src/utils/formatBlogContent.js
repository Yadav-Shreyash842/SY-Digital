import DOMPurify from 'dompurify'

const HTML_BLOCK_RE = /<(p|h[1-6]|ul|ol|li|blockquote|div|pre)\b/i
const BULLET_LINE_RE = /^(?:[•\-*]|\u2022)\s+(.+)$/
const NUMBERED_HEADING_RE = /^\d+\.\s+.{3,100}$/
const URL_RE = /(https?:\/\/[^\s<]+)/g

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function linkifyAndFormatInline(escapedText) {
  return escapedText.replace(URL_RE, (url) => {
    const cleanUrl = url.replace(/[.,;!?)]+$/, '')
    const trailing = url.slice(cleanUrl.length)
    return `<a href="${cleanUrl}" target="_blank" rel="noopener noreferrer" class="text-[#15423B] underline">${cleanUrl}</a>${trailing}`
  })
}

function formatBulletItem(rawText) {
  const escaped = escapeHtml(rawText)
  const colonIdx = escaped.indexOf(':')
  if (colonIdx > 0 && colonIdx <= 48) {
    const label = escaped.slice(0, colonIdx + 1)
    const rest = linkifyAndFormatInline(escaped.slice(colonIdx + 1))
    return `<li><strong>${label}</strong>${rest}</li>`
  }
  return `<li>${linkifyAndFormatInline(escaped)}</li>`
}

function isHeadingLine(line) {
  const trimmed = line.trim()
  if (!trimmed || trimmed.length > 95) return false
  if (NUMBERED_HEADING_RE.test(trimmed)) return true
  if (trimmed.endsWith('?') && !trimmed.includes('http')) return true
  return false
}

/**
 * Formats blog content into sanitized HTML.
 * Preserves rich HTML posts as-is and converts plain-text posts
 * (headings, bullet lists, paragraphs, links) into structured HTML.
 */
export function formatBlogContent(raw = '') {
  const content = String(raw || '').trim()
  if (!content) return ''

  if (HTML_BLOCK_RE.test(content)) {
    return DOMPurify.sanitize(content)
  }

  const lines = content.replace(/\r\n/g, '\n').split('\n')
  const parts = []
  let listItems = []
  let paraLines = []

  const flushList = () => {
    if (listItems.length > 0) {
      parts.push(`<ul>${listItems.join('')}</ul>`)
      listItems = []
    }
  }

  const flushParagraph = () => {
    if (paraLines.length > 0) {
      const joined = paraLines.map((l) => linkifyAndFormatInline(escapeHtml(l))).join('<br />')
      parts.push(`<p>${joined}</p>`)
      paraLines = []
    }
  }

  for (const rawLine of lines) {
    const line = rawLine.trim()
    if (!line) {
      flushParagraph()
      flushList()
      continue
    }

    const bulletMatch = line.match(BULLET_LINE_RE)
    if (bulletMatch) {
      flushParagraph()
      listItems.push(formatBulletItem(bulletMatch[1]))
      continue
    }

    flushList()
    if (paraLines.length === 0 && isHeadingLine(line)) {
      parts.push(`<h2>${escapeHtml(line)}</h2>`)
    } else {
      paraLines.push(line)
    }
  }

  flushParagraph()
  flushList()

  return DOMPurify.sanitize(parts.join('\n'))
}
