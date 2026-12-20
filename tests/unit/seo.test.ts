import { describe, expect, it } from 'vitest'
import { site } from '../../src/config/site.ts'
import { llmsTxt, pageMeta, renderHead, robotsTxt, sitemapXml } from '../../src/seo/meta.ts'

describe('pageMeta', () => {
  it('gives each page an absolute canonical URL and both language alternates', () => {
    const meta = pageMeta('es', { name: 'work', slug: 'objects' })
    expect(meta.canonical).toBe('https://nastiano.github.io/es/work/objects/')
    expect(meta.alternates).toEqual([
      { hreflang: 'en', href: 'https://nastiano.github.io/work/objects/' },
      { hreflang: 'es', href: 'https://nastiano.github.io/es/work/objects/' },
      { hreflang: 'x-default', href: 'https://nastiano.github.io/work/objects/' },
    ])
    expect(meta.title).toBe('Objects — E-commerce | Ignacio Hormazabal')
    expect(meta.image).toBe('https://nastiano.github.io/og/og-es.png')
  })

  it('describes the person on the home page with provided facts only', () => {
    const jsonLd = pageMeta('en', { name: 'home' }).jsonLd
    expect(jsonLd).toEqual({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: site.owner,
      jobTitle: 'Software developer',
      description: expect.any(String),
      url: 'https://nastiano.github.io/',
      address: { '@type': 'PostalAddress', addressCountry: 'CL' },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidad Técnica Federico Santa María' },
      sameAs: ['https://github.com/Nastiano', 'https://www.linkedin.com/in/ignacio-hormazabal-9048b9282'],
    })
    expect(pageMeta('en', { name: 'work', slug: 'linkly' }).jsonLd).toBeNull()
  })

  it('keeps the not-found page out of search results', () => {
    const head = renderHead(pageMeta('en', { name: 'notFound' }))
    expect(head).toContain('<meta data-head name="robots" content="noindex" />')
    expect(head).not.toContain('rel="canonical"')
    expect(head).not.toContain('hreflang')
  })
})

describe('renderHead', () => {
  it('escapes text and keeps JSON-LD from closing its script tag', () => {
    const meta = { ...pageMeta('en', { name: 'home' }), title: 'A "quoted" <title>', jsonLd: { note: '</script>' } }
    const head = renderHead(meta)
    expect(head).toContain('<title data-head>A &quot;quoted&quot; &lt;title&gt;</title>')
    expect(head).toContain('"\\u003c/script>"')
    expect(head.match(/<\/script>/g)).toHaveLength(1)
  })
})

describe('sitemap and robots', () => {
  it('lists the 24 public pages with alternates and no 404', () => {
    const xml = sitemapXml()
    expect(xml.match(/<url>/g)).toHaveLength(32)
    expect(xml).not.toContain('404')
    expect(xml).toContain('<loc>https://nastiano.github.io/es/work/linkly/</loc>')
  })

  it('points crawlers at the sitemap', () => {
    expect(robotsTxt()).toContain('Sitemap: https://nastiano.github.io/sitemap.xml')
  })

  it('summarises the site for language models without overstating project status', () => {
    const text = llmsTxt()
    expect(text.startsWith('# Ignacio Hormazabal\n')).toBe(true)
    expect(text.match(/^- \[/gm)).toHaveLength(16)
    expect(text.match(/ Demo: https:\/\/nastiano\.github\.io\/[a-z-]+\/ \(/g)).toHaveLength(15)
    expect(text).toContain('Source: https://github.com/Nastiano/pulse-analytics-mvp')
    expect(text).not.toMatch(/student|production/i)
  })
})
