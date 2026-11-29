import { useEffect } from 'react'

const SITE_NAME = 'SY Digital'
const BASE_URL = 'https://sy-digital.dev'
const DEFAULT_IMAGE = `${BASE_URL}/og-image.png`
const DEFAULT_DESCRIPTION =
  'SY Digital builds scalable full-stack web applications, enterprise platforms, UI/UX systems, and digital growth solutions.'

function upsertMeta(attrName, attrValue, content) {
  if (!content) return
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attrName, attrValue)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertCanonical(href) {
  let link = document.head.querySelector('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }
  link.setAttribute('href', href)
}

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: SITE_NAME,
    url: BASE_URL,
    logo: `${BASE_URL}/favicon.svg`,
    image: DEFAULT_IMAGE,
    email: 'yadavshreyash842@gmail.com',
    description: DEFAULT_DESCRIPTION,
    sameAs: [
      'https://github.com/Yadav-Shreyash842',
      'https://www.instagram.com/sy_digital.in',
    ],
  }
}

export function buildWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: BASE_URL,
  }
}

/**
 * Updates document title, meta description, canonical URL, OpenGraph/Twitter tags,
 * robots directive, and optional JSON-LD structured data for the current route.
 */
export default function useSEO({
  title,
  description = DEFAULT_DESCRIPTION,
  path = '/',
  image = DEFAULT_IMAGE,
  type = 'website',
  noindex = false,
  jsonLd = null,
} = {}) {
  const serializedJsonLd = jsonLd ? JSON.stringify(jsonLd) : ''

  useEffect(() => {
    const cleanPath = path.startsWith('/') ? path : `/${path}`
    const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} — Web Development, UI/UX & Digital Solutions Agency`
    const canonicalUrl = `${BASE_URL}${cleanPath === '/' ? '/' : cleanPath}`

    document.title = fullTitle
    upsertMeta('name', 'description', description)
    upsertMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow')
    upsertCanonical(canonicalUrl)

    upsertMeta('property', 'og:type', type)
    upsertMeta('property', 'og:site_name', SITE_NAME)
    upsertMeta('property', 'og:title', fullTitle)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', canonicalUrl)
    upsertMeta('property', 'og:image', image || DEFAULT_IMAGE)

    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', fullTitle)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', image || DEFAULT_IMAGE)

    const existingScript = document.getElementById('sy-seo-jsonld')
    if (serializedJsonLd) {
      const script = existingScript || document.createElement('script')
      script.id = 'sy-seo-jsonld'
      script.type = 'application/ld+json'
      script.textContent = serializedJsonLd
      if (!existingScript) {
        document.head.appendChild(script)
      }
    } else if (existingScript) {
      existingScript.remove()
    }

    return () => {
      const node = document.getElementById('sy-seo-jsonld')
      if (node) node.remove()
    }
  }, [title, description, path, image, type, noindex, serializedJsonLd])
}
