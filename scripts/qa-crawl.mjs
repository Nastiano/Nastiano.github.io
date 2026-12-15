// QA crawler for a local mirror of the published ecosystem (portfolio at /, each app at /<repo>/).
// Visits every portfolio page in both languages, checks every link, then opens each live-demo link
// on desktop and phone and records console errors, failed requests and horizontal overflow.
//   PLAYWRIGHT_CHROMIUM_PATH=/path/to/chrome node scripts/qa-crawl.mjs http://localhost:4400
import { chromium } from '@playwright/test'

const base = process.argv[2] ?? 'http://localhost:4400'
const PUBLIC = 'https://nastiano.github.io'
const local = (url) => url.replace(PUBLIC, base)
const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH })
const report = { pages: [], links: { internal: 0, demo: new Set(), source: new Set(), other: new Set() }, broken: [], apps: [] }

const sitemap = await (await fetch(`${base}/sitemap.xml`)).text()
const pages = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
const page = await browser.newPage()
const errors = []
page.on('pageerror', (e) => errors.push(e.message))
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
page.on('response', (r) => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`))

for (const url of pages) {
  errors.length = 0
  const res = await page.goto(local(url), { waitUntil: 'networkidle' })
  const hrefs = await page.$$eval('a[href]', (as) => as.map((a) => a.href))
  for (const href of hrefs) {
    if (href.startsWith(base)) {
      report.links.internal++
      const r = await fetch(href.split('#')[0])
      if (r.status !== 200) report.broken.push(`${url} -> ${href} (${r.status})`)
    } else if (href.startsWith(PUBLIC)) report.links.demo.add(href)
    else if (href.startsWith('https://github.com/Nastiano/')) report.links.source.add(href)
    else report.links.other.add(href)
  }
  report.pages.push({ url, status: res?.status(), errors: [...errors] })
}

for (const demo of [...report.links.demo].filter((h) => new URL(h).pathname !== '/')) {
  for (const [name, viewport] of [['desktop', { width: 1440, height: 900 }], ['phone', { width: 360, height: 780 }]]) {
    const ctx = await browser.newContext({ viewport, deviceScaleFactor: name === 'phone' ? 3 : 1, hasTouch: name === 'phone' })
    const p = await ctx.newPage()
    const errs = []
    p.on('pageerror', (e) => errs.push(e.message))
    p.on('console', (m) => m.type() === 'error' && errs.push(m.text()))
    p.on('response', (r) => r.status() >= 400 && errs.push(`${r.status()} ${r.url()}`))
    const res = await p.goto(local(demo), { waitUntil: 'networkidle' })
    await p.waitForTimeout(800)
    const info = await p.evaluate(() => ({
      title: document.title,
      h1: document.querySelector('h1')?.textContent?.trim() ?? '',
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      mode: document.body.innerText.match(/Local demo|Demo local|Supabase|demo data|datos de demo/i)?.[0] ?? '',
    }))
    report.apps.push({ demo, viewport: name, status: res?.status(), ...info, errors: errs })
    await ctx.close()
  }
}

await browser.close()
const out = { ...report, links: { internal: report.links.internal, demo: [...report.links.demo], source: [...report.links.source], other: [...report.links.other] } }
console.log(JSON.stringify(out, null, 1))
