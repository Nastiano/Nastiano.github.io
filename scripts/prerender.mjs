// Writes one static HTML file per route after the client and SSR builds, plus sitemap.xml and
// robots.txt. GitHub Pages then serves real pages (status 200, per-page metadata) at clean URLs.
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

const pages = server.prerenderPages()
for (const page of pages) {
  const meta = server.pageMeta(page.lang, page.route)
  const notFound = page.route.name === 'notFound'
  const html = template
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
