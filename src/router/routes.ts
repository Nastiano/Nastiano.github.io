import { projects, type ProjectSlug } from '../data/projects.ts'
import type { Lang } from '../i18n/index.ts'

export type Route =
  | { name: 'home' }
  | { name: 'work'; slug: ProjectSlug }
  | { name: 'brand' }
  | { name: 'notFound' }

export interface RouteLocation {
  lang: Lang
  route: Route
  /** Normalised path, always with a trailing slash (e.g. "/es/work/slot/"). */
  path: string
  hash: string
}

const SLUGS = new Set<string>(projects.map((project) => project.slug))

export function normalisePath(pathname: string): string {
  let path = pathname.replace(/\/index\.html$/, '/').replace(/\/{2,}/g, '/')
  if (!path.startsWith('/')) path = `/${path}`
  if (!path.endsWith('/')) path = `${path}/`
  return path
}

export function parsePath(pathname: string, hash = ''): RouteLocation {
  const path = normalisePath(pathname)
  const lang: Lang = path === '/es/' || path.startsWith('/es/') ? 'es' : 'en'
  const rest = lang === 'es' ? path.slice(3) || '/' : path
  const segments = rest.split('/').filter(Boolean)
  let route: Route = { name: 'notFound' }
  if (segments.length === 0) route = { name: 'home' }
  else if (segments[0] === 'work' && segments.length === 2 && SLUGS.has(segments[1])) {
    route = { name: 'work', slug: segments[1] as ProjectSlug }
  } else if (segments[0] === 'brand' && segments.length === 1) route = { name: 'brand' }
  return { lang, route, path, hash }
}

/** Path of a route in a language; "notFound" maps to that language's home. */
export function pathFor(lang: Lang, route: Route): string {
  const prefix = lang === 'es' ? '/es' : ''
  switch (route.name) {
    case 'work':
      return `${prefix}/work/${route.slug}/`
    case 'brand':
      return `${prefix}/brand/`
    default:
      return `${prefix}/`
  }
}

export interface PrerenderPage {
  lang: Lang
  route: Route
  path: string
  /** Output file relative to dist/. */
  file: string
}

/** Every page written to static HTML at build time (GitHub Pages serves them as real files). */
export function prerenderPages(): PrerenderPage[] {
  const routes: Route[] = [
    { name: 'home' },
    ...projects.map((project): Route => ({ name: 'work', slug: project.slug })),
    { name: 'brand' },
  ]
  const pages: PrerenderPage[] = []
  for (const lang of ['en', 'es'] as const) {
    for (const route of routes) {
      const path = pathFor(lang, route)
      pages.push({ lang, route, path, file: `${path.slice(1)}index.html` })
    }
  }
  pages.push({ lang: 'en', route: { name: 'notFound' }, path: '/404/', file: '404.html' })
  return pages
}

export const sameRoute = (a: Route, b: Route): boolean =>
  a.name === b.name && (a.name !== 'work' || (b.name === 'work' && a.slug === b.slug))
