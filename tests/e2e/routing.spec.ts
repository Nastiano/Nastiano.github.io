import { expect, test, type Page } from '@playwright/test'

// Navigation behaves the same on every screen; run it on one desktop and one phone.
const PROJECTS = ['desktop-1080', 'iphone-17']

function trackErrors(page: Page): string[] {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  return errors
}

const onlyOnRoutingProjects = () =>
  test.skip(!PROJECTS.includes(test.info().project.name), 'routing runs on one desktop and one phone')

test('every page is served as static HTML with its own metadata', async ({ request }) => {
  onlyOnRoutingProjects()
  const pages = [
    { path: '/', title: 'Ignacio Hormazabal — Software developer', canonical: 'https://nastiano.github.io/' },
    { path: '/es/', title: 'Ignacio Hormazabal — Desarrollador de software', canonical: 'https://nastiano.github.io/es/' },
    { path: '/work/slot/', title: 'Slot — Booking system | Ignacio Hormazabal', canonical: 'https://nastiano.github.io/work/slot/' },
    {
      path: '/es/work/objects/',
      title: 'Objects — E-commerce | Ignacio Hormazabal',
      canonical: 'https://nastiano.github.io/es/work/objects/',
    },
    { path: '/brand/', title: 'Brand board | Ignacio Hormazabal', canonical: 'https://nastiano.github.io/brand/' },
  ]
  for (const page of pages) {
    const response = await request.get(page.path)
    expect(response.status(), page.path).toBe(200)
    const html = await response.text()
    expect(html, page.path).toContain(`<title data-head>${page.title}</title>`)
    expect(html, page.path).toContain(`<link data-head rel="canonical" href="${page.canonical}" />`)
    expect(html, page.path).toMatch(/<div id="root" data-path="[^"]+"><div/)
    expect(html, page.path).toMatch(/<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'sha256-[^']+'/)
  }
  for (const asset of ['/sitemap.xml', '/robots.txt', '/llms.txt', '/og/og-en.png', '/og/og-es.png', '/favicon.svg', '/404.html']) {
    expect((await request.get(asset)).status(), asset).toBe(200)
  }
})

test('a case study opened directly hydrates without errors', async ({ page }) => {
  onlyOnRoutingProjects()
  const errors = trackErrors(page)
  await page.goto('/es/work/slot/')
  await expect(page.getByRole('heading', { level: 1, name: 'Slot' })).toBeVisible()
  await expect(page.locator('html')).toHaveAttribute('lang', 'es')
  await expect(page.getByText('Estado de despliegue')).toBeVisible()
  await page.waitForTimeout(500)
  expect(errors).toEqual([])
})

test('cards open case studies without reloading, and back returns home', async ({ page }) => {
  onlyOnRoutingProjects()
  const errors = trackErrors(page)
  await page.goto('/')
  await page.evaluate(() => Object.assign(window, { sameDocumentMarker: true }))
  await page.getByRole('link', { name: 'Ledger', exact: true }).click()

  await expect(page).toHaveURL(/\/work\/ledger\/$/)
  await expect(page.getByRole('heading', { level: 1, name: 'Ledger' })).toBeVisible()
  await expect(page).toHaveTitle('Ledger — Personal finance | Ignacio Hormazabal')
  expect(await page.locator('head title').count()).toBe(1)
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://nastiano.github.io/work/ledger/')
  expect(await page.evaluate(() => (window as { sameDocumentMarker?: boolean }).sameDocumentMarker)).toBe(true)
  expect(await page.evaluate(() => window.scrollY)).toBe(0)

  await page.goBack()
  await expect(page).toHaveURL(/\/$/)
  await expect(page.locator('#hero-title')).toBeVisible()
  expect(await page.evaluate(() => (window as { sameDocumentMarker?: boolean }).sameDocumentMarker)).toBe(true)
  expect(errors).toEqual([])
})

test('header links reach home sections from a case study', async ({ page }) => {
  onlyOnRoutingProjects()
  const errors = trackErrors(page)
  await page.goto('/work/taskflow/')
  await expect(page.getByRole('heading', { level: 1, name: 'Taskflow' })).toBeVisible()
  const menu = page.getByRole('button', { name: 'Menu' })
  if (await menu.isVisible()) {
    await menu.click()
    await page.getByRole('dialog', { name: 'Menu' }).getByRole('link', { name: 'About' }).click()
  } else {
    await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'About' }).click()
  }
  await expect(page).toHaveURL(/\/#about$/)
  await expect(page.locator('#about')).toBeInViewport()
  expect(errors).toEqual([])
})

test('unknown addresses show the not-found page', async ({ page }) => {
  onlyOnRoutingProjects()
  const errors = trackErrors(page)
  await page.goto('/es/no-existe/')
  await expect(page.getByRole('heading', { level: 1, name: 'Aquí no hay nada.' })).toBeVisible()
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex')
  await page.getByRole('link', { name: 'Ir a la página de inicio' }).click()
  await expect(page).toHaveURL(/\/es\/$/)
  expect(errors).toEqual([])
})

test('a saved language choice applies before the page paints', async ({ page }) => {
  onlyOnRoutingProjects()
  await page.addInitScript(() => localStorage.setItem('ih.lang', 'es'))
  await page.goto('/work/pulse/')
  await expect(page).toHaveURL(/\/es\/work\/pulse\/$/)
  await expect(page.getByRole('heading', { level: 1, name: 'Pulse' })).toBeVisible()
})

test('first-time visitors with a Spanish browser get the Spanish site', async ({ browser }, testInfo) => {
  onlyOnRoutingProjects()
  const context = await browser.newContext({ ...testInfo.project.use, locale: 'es-CL' })
  const page = await context.newPage()
  await page.goto('/')
  await expect(page).toHaveURL(/\/es\/$/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'es')
  await context.close()
})

test('the contact form validates, then hands the message to the email app', async ({ page }) => {
  onlyOnRoutingProjects()
  await page.goto('/#contact')
  const submit = page.getByRole('button', { name: 'Write the email' })
  await expect(submit).toBeEnabled()
  await submit.click()
  await expect(page.getByText('Enter your name.')).toBeVisible()
  await expect(page.getByRole('textbox', { name: 'Name' })).toBeFocused()
  await page.getByRole('textbox', { name: 'Name' }).fill('Ada Lovelace')
  await page.getByRole('textbox', { name: 'Your email' }).fill('ada@example.com')
  await page.getByRole('textbox', { name: 'Message' }).fill('I would like to talk about a project.')
  await submit.click()
  await expect(page.getByText(/write to ignacio\.hormazaval@usm\.cl/)).toBeVisible()
})
