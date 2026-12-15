// Captures a screenshot of each MVP's built site for the portfolio cards.
// Usage: node scripts/capture-previews.mjs <baseUrl> <outDir>
// Serve the ten `dist/` folders under <baseUrl>/<repo>/ first (same paths as GitHub Pages).
import { chromium } from '@playwright/test'

const [base = 'http://localhost:4300', out = '/tmp/shots'] = process.argv.slice(2)
const shots = [
  { name: 'taskflow', path: 'taskflow-mvp/' },
  { name: 'stockroom', path: 'stockroom-mvp/' },
  { name: 'leadspace', path: 'leadspace-mvp/' },
  { name: 'slot', path: 'slot-booking-mvp/' },
  { name: 'ledger', path: 'ledger-finance-mvp/' },
  { name: 'forma', path: 'forma-design-system/#/components/button' },
  { name: 'objects', path: 'objects-ecommerce-mvp/' },
  { name: 'resolve', path: 'resolve-support-mvp/', prepare: async (page) => { await page.getByText('Agent', { exact: true }).click(); await page.waitForTimeout(4500) } },
  { name: 'endpoint', path: 'endpoint-api-explorer/', prepare: async (page) => page.getByRole('button', { name: 'Send' }).click() },
  { name: 'pulse', path: 'pulse-analytics-mvp/' },
]

const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH })
for (const shot of shots) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, locale: 'en-US', reducedMotion: 'reduce' })
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto(`${base}/${shot.path}`, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  if (shot.prepare) await shot.prepare(page)
  await page.waitForTimeout(900)
  await page.screenshot({ path: `${out}/${shot.name}.png` })
  console.log(shot.name, errors.length ? `ERRORS: ${errors.join('; ')}` : 'ok')
  await context.close()
}
await browser.close()
