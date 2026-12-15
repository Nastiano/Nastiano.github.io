// Writes one static HTML file per route after the client and SSR builds, plus sitemap.xml and
// robots.txt. GitHub Pages then serves real pages (status 200, per-page metadata) at clean URLs.
import { createHash } from 'node:crypto'
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = resolve(import.meta.dirname, '..')
const dist = join(root, 'dist')
const ssrDir = join(root, 'dist-ssr')
const server = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href)

const template = await readFile(join(dist, 'index.html'), 'utf8')
for (const marker of ['<!--head:start-->', '<!--head:end-->', '<div id="root"></div>', '<html lang="en" data-theme="light">']) {
  if (!template.includes(marker)) throw new Error(`index.html is missing the marker ${marker}`)
}

// Content Security Policy as a <meta> tag (GitHub Pages cannot send response headers). The one
// inline script (theme and language before first paint) is allowed by its hash; nothing else
// inline may run, and the page may only load its own files.
const inlineScripts = [...template.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(
  (match) => `'sha256-${createHash('sha256').update(match[1]).digest('base64')}'`,
)
const csp = [
  "default-src 'self'",
  `script-src 'self' ${inlineScripts.join(' ')}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  // Vite inlines the smallest font subsets as data: URLs.
  "font-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
].join('; ')
const cspTag = `<meta http-equiv="Content-Security-Policy" content="${csp}" />`

const pages = server.prerenderPages()
for (const page of pages) {
  const meta = server.pageMeta(page.lang, page.route)
  const notFound = page.route.name === 'notFound'
  const html = template
    .replace('<head>', `<head>\n    ${cspTag}`)
    .replace(/<!--head:start-->[\s\S]*?<!--head:end-->/, server.renderHead(meta))
    .replace('<html lang="en" data-theme="light">', `<html lang="${page.lang}" data-theme="light"${notFound ? ' data-route="404"' : ''}>`)
    .replace('<div id="root"></div>', `<div id="root" data-path="${page.path}">${server.render(page.path)}</div>`)
  const file = join(dist, page.file)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html)
}

await writeFile(join(dist, 'sitemap.xml'), server.sitemapXml())
await writeFile(join(dist, 'robots.txt'), server.robotsTxt())
await writeFile(join(dist, 'llms.txt'), server.llmsTxt())
await rm(ssrDir, { recursive: true, force: true })
console.log(`prerendered ${pages.length} pages, sitemap.xml, robots.txt and llms.txt`)
