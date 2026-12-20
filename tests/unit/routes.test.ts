import { describe, expect, it } from 'vitest'
import { normalisePath, parsePath, pathFor, prerenderPages } from '../../src/router/routes.ts'

describe('normalisePath', () => {
  it('adds the trailing slash and collapses duplicates', () => {
    expect(normalisePath('/work/slot')).toBe('/work/slot/')
    expect(normalisePath('//es//work//slot')).toBe('/es/work/slot/')
    expect(normalisePath('/index.html')).toBe('/')
    expect(normalisePath('/es/index.html')).toBe('/es/')
    expect(normalisePath('')).toBe('/')
  })
})

describe('parsePath', () => {
  it('reads the language from the /es prefix', () => {
    expect(parsePath('/')).toMatchObject({ lang: 'en', route: { name: 'home' } })
    expect(parsePath('/es')).toMatchObject({ lang: 'es', route: { name: 'home' }, path: '/es/' })
    expect(parsePath('/es/work/slot')).toMatchObject({ lang: 'es', route: { name: 'work', slug: 'slot' } })
  })

  it('treats unknown projects, partial paths and look-alike prefixes as not found', () => {
    expect(parsePath('/work/').route).toEqual({ name: 'notFound' })
    expect(parsePath('/work/unknown/').route).toEqual({ name: 'notFound' })
    expect(parsePath('/work/slot/extra/').route).toEqual({ name: 'notFound' })
    expect(parsePath('/esp/')).toMatchObject({ lang: 'en', route: { name: 'notFound' } })
  })

  it('keeps the hash for in-page targets', () => {
    expect(parsePath('/es/', '#work').hash).toBe('#work')
  })
})

describe('pathFor and prerenderPages', () => {
  const pages = prerenderPages()

  it('lists every page once in both languages, plus the 404 page', () => {
    expect(pages).toHaveLength(33)
    expect(new Set(pages.map((page) => page.file)).size).toBe(33)
    expect(pages.filter((page) => page.lang === 'es')).toHaveLength(16)
    expect(pages.at(-1)?.file).toBe('404.html')
  })

  it('round-trips every page path', () => {
    for (const page of pages.filter((item) => item.route.name !== 'notFound')) {
      const parsed = parsePath(pathFor(page.lang, page.route))
      expect(parsed.lang).toBe(page.lang)
      expect(parsed.route).toEqual(page.route)
      expect(page.file).toBe(`${page.path.slice(1)}index.html`)
    }
  })
})
