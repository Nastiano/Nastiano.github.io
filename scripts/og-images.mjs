// Renders the Open Graph images (1200×630) for both languages into public/og/.
// Run locally when the copy or the visual system changes; the PNGs are committed as static assets.
//   PLAYWRIGHT_CHROMIUM_PATH=/path/to/chrome node scripts/og-images.mjs
import { chromium } from '@playwright/test'
import { readFile, mkdir } from 'node:fs/promises'
import { join, resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const font = await readFile(join(root, 'node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2'))
const fontUrl = `data:font/woff2;base64,${font.toString('base64')}`

const copy = {
  en: {
    lines: ['Designing interfaces.', 'Engineering solutions.'],
    role: 'Software developer',
    title: 'Computer Engineering graduate · UTFSM',
  },
  es: {
    lines: ['Diseño interfaces.', 'Desarrollo soluciones.'],
    role: 'Desarrollador de software',
    title: 'Egresado de Ingeniería en Informática · UTFSM',
  },
}

const page = (lang) => `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><style>
@font-face { font-family: 'Archivo'; src: url(${fontUrl}) format('woff2'); font-weight: 100 900; font-stretch: 62% 125%; }
* { box-sizing: border-box; margin: 0; }
html, body { width: 1200px; height: 630px; }
body {
  position: relative; overflow: hidden; padding: 56px 64px; display: grid; grid-template-rows: auto 1fr auto;
  background-color: #f5f4f0; color: #111; font-family: 'Archivo', sans-serif;
  background-image: radial-gradient(circle, rgb(17 17 17 / 0.16) 1px, transparent 1.4px);
  background-size: 24px 24px; background-position: -12px -12px;
}
.bar { display: flex; justify-content: space-between; align-items: baseline; font-size: 22px; }
.name { font-weight: 800; font-variation-settings: 'wdth' 100; letter-spacing: -0.01em; text-transform: uppercase; }
.muted { color: #66655f; font-weight: 500; }
.stage { align-self: center; position: relative; }
.line { display: block; width: max-content; white-space: nowrap; font-weight: 800; text-transform: uppercase; line-height: 0.9; letter-spacing: -0.02em; }
.selection { position: absolute; inset: -14px -16px; outline: 1.5px solid #3155ff; }
.selection i { position: absolute; width: 11px; height: 11px; background: #f5f4f0; border: 1.5px solid #3155ff; }
.selection i:nth-child(1) { left: -6px; top: -6px } .selection i:nth-child(2) { right: -6px; top: -6px }
.selection i:nth-child(3) { left: -6px; bottom: -6px } .selection i:nth-child(4) { right: -6px; bottom: -6px }
.tag { position: absolute; left: -16px; bottom: -46px; padding: 3px 8px; background: #3155ff; color: #fff; font-size: 16px; font-weight: 600; }
</style></head><body>
<div class="bar"><span class="name">Ignacio Hormazabal</span><span class="muted">${copy[lang].role}</span></div>
<div class="stage" id="stage">
  ${copy[lang].lines.map((line) => `<span class="line">${line}</span>`).join('')}
  <span class="selection"><i></i><i></i><i></i><i></i></span>
  <span class="tag" id="tag"></span>
</div>
<div class="bar"><span>${copy[lang].title}</span><span class="muted">nastiano.github.io</span></div>
<script>
// Same idea as the site: one shared size, then each line fitted to the full width on the wdth axis.
document.fonts.ready.then(() => {
  const width = 1200 - 128 - 8
  const lines = [...document.querySelectorAll('.line')]
  const measure = (el, wdth, size) => { el.style.fontVariationSettings = "'wdth' " + wdth; el.style.fontSize = size + 'px'; return el.getBoundingClientRect().width }
  const size = Math.min(...lines.map((el) => width / (measure(el, 80, 100) / 100)))
  const stretches = lines.map((el) => {
    let lo = 62, hi = 125
    for (let i = 0; i < 30; i++) { const mid = (lo + hi) / 2; if (measure(el, mid, size) > width) hi = mid; else lo = mid }
    measure(el, lo, size)
    return lo
  })
  document.getElementById('tag').textContent = 'wdth ' + stretches.map((s) => s.toFixed(1)).join(' / ') + ' at ' + Math.round(size) + 'px'
  document.body.dataset.ready = 'true'
})
</script></body></html>`

const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH || undefined })
const context = await browser.newContext({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
await mkdir(join(root, 'public/og'), { recursive: true })
for (const lang of Object.keys(copy)) {
  const tab = await context.newPage()
  await tab.setContent(page(lang))
  await tab.waitForSelector('body[data-ready="true"]')
  await tab.screenshot({ path: join(root, `public/og/og-${lang}.png`) })
  await tab.close()
  console.log(`public/og/og-${lang}.png`)
}
await browser.close()
