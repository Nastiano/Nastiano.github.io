import { site } from '../config/site.ts'
import { projects } from '../data/projects.ts'
import { messages, type Lang } from '../i18n/index.ts'
import { pathFor, prerenderPages, type Route } from '../router/routes.ts'

export interface PageMeta {
  lang: Lang
  title: string
  description: string
  canonical: string
  alternates: ReadonlyArray<{ hreflang: string; href: string }>
  image: string
  type: 'website' | 'article'
  noindex: boolean
  jsonLd: Record<string, unknown> | null
}

const ORIGIN = site.pagesOrigin
const LOCALE: Record<Lang, string> = { en: 'en_US', es: 'es_CL' }
const absolute = (lang: Lang, route: Route) => `${ORIGIN}${pathFor(lang, route)}`

function person(lang: Lang): Record<string, unknown> {
  const sameAs = [site.links.github, site.links.linkedin].filter((link): link is string => Boolean(link))
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.owner,
    jobTitle: lang === 'es' ? 'Desarrollador de software' : 'Software developer',
    description: messages[lang].meta.description,
    url: absolute(lang, { name: 'home' }),
    address: { '@type': 'PostalAddress', addressCountry: 'CL' },
    ...(site.education.institution
      ? { alumniOf: { '@type': 'CollegeOrUniversity', name: site.education.institution } }
      : {}),
    sameAs,
  }
}

/** Title, description, canonical URL, language alternates and social image for one page. */
export function pageMeta(lang: Lang, route: Route): PageMeta {
  const m = messages[lang]
  const base = {
    lang,
    canonical: absolute(lang, route),
    alternates: [
      { hreflang: 'en', href: absolute('en', route) },
      { hreflang: 'es', href: absolute('es', route) },
      { hreflang: 'x-default', href: absolute('en', route) },
    ],
    image: `${ORIGIN}/og/og-${lang}.png`,
    type: 'website' as const,
    noindex: false,
    jsonLd: null,
  }
  switch (route.name) {
    case 'home':
      return { ...base, title: m.meta.title, description: m.meta.description, jsonLd: person(lang) }
    case 'work': {
      const project = projects.find((item) => item.slug === route.slug)
      const copy = m.work.projects[route.slug]
      return {
        ...base,
        type: 'article',
        title: `${project?.name ?? route.slug} — ${copy.category} | ${site.owner}`,
        description: copy.summary,
      }
    }
    case 'brand':
      return { ...base, title: `${m.brand.title} | ${site.owner}`, description: m.brand.intro }
    case 'notFound':
      return {
        ...base,
        title: `${m.notFound.title} | ${site.owner}`,
        description: m.notFound.description,
        noindex: true,
        alternates: [],
      }
  }
}

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** The <head> tags for a page; every tag is marked so the client can replace them on navigation. */
export function renderHead(meta: PageMeta): string {
  const tags = [
    `<title data-head>${escapeHtml(meta.title)}</title>`,
    `<meta data-head name="description" content="${escapeHtml(meta.description)}" />`,
    meta.noindex ? '' : `<link data-head rel="canonical" href="${meta.canonical}" />`,
    ...meta.alternates.map((alt) => `<link data-head rel="alternate" hreflang="${alt.hreflang}" href="${alt.href}" />`),
    meta.noindex ? '<meta data-head name="robots" content="noindex" />' : '',
    `<meta data-head property="og:type" content="${meta.type}" />`,
    `<meta data-head property="og:site_name" content="${escapeHtml(site.owner)}" />`,
    `<meta data-head property="og:title" content="${escapeHtml(meta.title)}" />`,
    `<meta data-head property="og:description" content="${escapeHtml(meta.description)}" />`,
    meta.noindex ? '' : `<meta data-head property="og:url" content="${meta.canonical}" />`,
    `<meta data-head property="og:image" content="${meta.image}" />`,
    '<meta data-head property="og:image:width" content="1200" />',
    '<meta data-head property="og:image:height" content="630" />',
    `<meta data-head property="og:locale" content="${LOCALE[meta.lang]}" />`,
    '<meta data-head name="twitter:card" content="summary_large_image" />',
    meta.jsonLd
      ? `<script data-head type="application/ld+json">${JSON.stringify(meta.jsonLd).replace(/</g, '\\u003c')}</script>`
      : '',
  ]
  return tags.filter(Boolean).join('\n    ')
}

/** Browser side: swap the marked head tags for the current page's. */
export function applyHead(meta: PageMeta): void {
  document.head.querySelectorAll('[data-head]').forEach((node) => node.remove())
  document.head.append(document.createRange().createContextualFragment(renderHead(meta)))
}

export function sitemapXml(): string {
  const urls = prerenderPages()
    .filter((page) => page.route.name !== 'notFound')
    .map((page) => {
      const meta = pageMeta(page.lang, page.route)
      const links = meta.alternates
        .map((alt) => `    <xhtml:link rel="alternate" hreflang="${alt.hreflang}" href="${alt.href}" />`)
        .join('\n')
      return `  <url>\n    <loc>${meta.canonical}</loc>\n${links}\n  </url>`
    })
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`
}

export const robotsTxt = (): string => `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\n`

/** /llms.txt (llmstxt.org): a plain Markdown summary of the site for language models. */
export function llmsTxt(): string {
  const m = messages.en
  const work = projects
    .map((project) => {
      const copy = m.work.projects[project.slug]
      const demo = project.status === 'live' ? ` Demo: ${site.pagesOrigin}/${project.repo}/ (${m.work.dataMode[project.dataMode].toLowerCase()}).` : ''
      return `- [${project.name}](${absolute('en', { name: 'work', slug: project.slug })}): ${copy.category}. ${copy.summary}${demo} Source: https://github.com/${site.githubUser}/${project.repo}`
    })
    .join('\n')
  return [
    `# ${site.owner}`,
    '',
    `> ${m.meta.description} Based in ${site.country}.`,
    '',
    `The site is available in English (${absolute('en', { name: 'home' })}) and Spanish (${absolute('es', { name: 'home' })}). Each project below is a working demo application in its own repository, published on GitHub Pages; each page says how the demo gets its data.`,
    '',
    '## Projects',
    '',
    work,
    '',
    '## Optional',
    '',
    `- [Brand board](${absolute('en', { name: 'brand' })}): the visual system behind the site.`,
    `- [GitHub](${site.links.github})`,
    '',
  ].join('\n')
}
