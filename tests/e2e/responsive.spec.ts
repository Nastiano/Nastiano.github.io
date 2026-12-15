import { expect, test, type Page } from '@playwright/test'

async function openHome(page: Page, errors: string[]) {
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  await page.goto('/')
  await page.waitForSelector('#hero-title[data-phase="settled"]', { timeout: 15_000 })
}

test('home layout holds on this screen', async ({ page }, testInfo) => {
  const errors: string[] = []
  await openHome(page, errors)

  // No horizontal scrolling at any width. Mobile emulation widens the layout viewport to fit
  // overflowing content, so compare against the device's configured width, not innerWidth.
  const deviceWidth = page.viewportSize()?.width ?? 0
  const layout = await page.evaluate((width) => {
    const offenders = [...document.querySelectorAll<HTMLElement>('body *')]
      .filter((element) => element.getBoundingClientRect().right > width + 0.5)
      .filter((element) => !element.closest('[aria-hidden="true"][class*="viewport"]'))
      .slice(0, 5)
      .map((element) => `${element.tagName.toLowerCase()}.${element.className}`)
    return { scrollWidth: document.documentElement.scrollWidth, scale: window.visualViewport?.scale ?? 1, offenders }
  }, deviceWidth)
  expect(layout.scrollWidth, `page wider than ${deviceWidth}px: ${layout.offenders.join(', ')}`).toBeLessThanOrEqual(deviceWidth)
  expect(layout.scale, 'page was zoomed out to fit').toBe(1)

  // The display font is in use and every headline line spans its container (±2px).
  expect(await page.evaluate(() => document.fonts.check('800 16px "Archivo Variable"'))).toBe(true)
  const lines = await page.evaluate(() => {
    const title = document.querySelector<HTMLElement>('#hero-title')
    if (!title) return []
    return [...title.querySelectorAll<HTMLElement>('[data-metrics]')].map((line) => ({
      width: line.getBoundingClientRect().width,
      container: title.getBoundingClientRect().width,
    }))
  })
  expect(lines.length).toBeGreaterThan(0)
  for (const line of lines) expect(Math.abs(line.width - line.container), `line ${line.width} vs ${line.container}`).toBeLessThanOrEqual(1)

  // Hairlines land on whole physical pixels for this device-pixel ratio.
  const { hairline, dpr } = await page.evaluate(() => ({
    hairline: Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hairline')),
    dpr: window.devicePixelRatio,
  }))
  const physical = hairline * dpr
  expect(Math.abs(physical - Math.round(physical)), `hairline ${hairline}px at ${dpr}x`).toBeLessThan(0.02)

  // Every visible control in the header is at least 44 CSS px tall.
  const smallTargets = await page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>('header a, header button')]
      .filter((element) => {
        const box = element.getBoundingClientRect()
        return box.width > 0 && box.height > 0 && box.height < 43.5
      })
      .map((element) => element.textContent?.trim() ?? element.tagName),
  )
  expect(smallTargets).toEqual([])

  await page.screenshot({ path: `test-results/screens/${testInfo.project.name}.png` })

  // The opening redlines fade once the intro is over (they stay only in Inspect mode).
  await expect(page.locator('#hero-title [data-active]')).toHaveAttribute('data-active', 'false', { timeout: 6_000 })

  // Spanish copy re-fits in place, without a reload, and still fits this screen.
  await page.getByRole('button', { name: 'Spanish' }).first().click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'es')
  await page.waitForFunction(() =>
    [...document.querySelectorAll('#hero-title [data-metrics]')].some((line) => line.textContent?.startsWith('Dise')),
  )
  await page.waitForTimeout(400)
  const spanish = await page.evaluate(() => {
    const title = document.querySelector<HTMLElement>('#hero-title')
    if (!title) return { lines: [], scrollWidth: 0 }
    const width = title.getBoundingClientRect().width
    return {
      lines: [...title.querySelectorAll<HTMLElement>('[data-metrics]')].map((line) => line.getBoundingClientRect().width - width),
      scrollWidth: document.documentElement.scrollWidth,
    }
  })
  for (const delta of spanish.lines) expect(Math.abs(delta), `Spanish line off by ${delta}px`).toBeLessThanOrEqual(1)
  expect(spanish.scrollWidth).toBeLessThanOrEqual(deviceWidth)
  expect(errors).toEqual([])
})

test('header labels stay on one line in both languages', async ({ page }) => {
  const own = page.viewportSize() ?? { width: 0, height: 0 }
  // Desktop profiles also try the narrowest widths that show the full navigation.
  const widths = own.width >= 1024 ? [1024, 1280, own.width] : [own.width]
  for (const width of widths) for (const path of ['/', '/es/']) {
    await page.setViewportSize({ width, height: own.height })
    await page.goto(path)
    await page.waitForTimeout(300)
    // A visible text run that breaks across lines returns rects with different tops.
    const wrapped = await page.evaluate(() => {
      const found: string[] = []
      for (const control of document.querySelectorAll<HTMLElement>('header a, header button')) {
        const walker = document.createTreeWalker(control, NodeFilter.SHOW_TEXT)
        for (let node = walker.nextNode(); node; node = walker.nextNode()) {
          const parent = node.parentElement
          if (!node.textContent?.trim() || !parent || parent.getBoundingClientRect().width <= 1) continue
          const range = document.createRange()
          range.selectNodeContents(node)
          const tops = new Set([...range.getClientRects()].map((rect) => Math.round(rect.top)))
          if (tops.size > 1) found.push(node.textContent.trim())
        }
      }
      return found
    })
    expect(wrapped, `wrapped header labels on ${path} at ${width}px`).toEqual([])
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
  }
})

test('filtering keeps complete rows and announces the result', async ({ page }, testInfo) => {
  test.skip((page.viewportSize()?.width ?? 0) < 1024, 'desktop grid only')
  const errors: string[] = []
  await openHome(page, errors)
  // The backdrop draws a still frame after load, starts moving on the first pointer movement,
  // then follows the mouse.
  const backdrop = page.getByTestId('backdrop')
  await expect(backdrop.locator('canvas')).toHaveAttribute('data-ready', 'true', { timeout: 5000 })
  await expect(backdrop).toHaveAttribute('data-running', 'false')
  await page.mouse.move(300, 300)
  await page.mouse.move(420, 360, { steps: 4 })
  await expect(backdrop).toHaveAttribute('data-running', 'true')
  await expect(backdrop).toHaveAttribute('data-pointer', 'mouse')
  // Frames are redrawn continuously (and the canvas may be resized once on slow machines): poll.
  await expect
    .poll(
      () =>
        backdrop.locator('canvas').evaluate((canvas: HTMLCanvasElement) => {
          const { data } = canvas.getContext('2d')!.getImageData(0, 0, canvas.width, canvas.height)
          let inked = 0
          for (let i = 3; i < data.length; i += 4) if (data[i] > 0) inked++
          return inked
        }),
      { message: 'contour pixels drawn' },
    )
    .toBeGreaterThan(1000)

  await page.getByRole('button', { name: /^Backend/ }).click()
  await expect(page.getByRole('article')).toHaveCount(3)
  await expect(page.getByText('Showing 3 of 10 projects')).toBeVisible()
  await page.locator('#work').scrollIntoViewIfNeeded()
  await page.waitForTimeout(700)
  await page.locator('#work').screenshot({ path: `test-results/screens/${testInfo.project.name}-filter.png` })
  expect(errors).toEqual([])
})

test('mobile menu opens as a modal and closes with Escape', async ({ page }) => {
  test.skip((page.viewportSize()?.width ?? 0) >= 1024, 'mobile and tablet only')
  const errors: string[] = []
  await openHome(page, errors)
  await page.getByRole('button', { name: 'Menu' }).click()
  const dialog = page.getByRole('dialog', { name: 'Menu' })
  await expect(dialog).toBeVisible()
  await expect(dialog.getByRole('link', { name: 'Work' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(page.getByRole('button', { name: 'Menu' })).toBeFocused()
  expect(errors).toEqual([])
})

test('case study layout holds on this screen', async ({ page }, testInfo) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  // Spanish copy runs longest, so it is the harder case for narrow screens.
  await page.goto('/es/work/objects/')
  await page.waitForSelector('#case-title[data-phase="settled"]', { timeout: 15_000 })

  const deviceWidth = page.viewportSize()?.width ?? 0
  const layout = await page.evaluate((width) => {
    const offenders = [...document.querySelectorAll<HTMLElement>('body *')]
      .filter((element) => element.getBoundingClientRect().right > width + 0.5)
      .slice(0, 5)
      .map((element) => `${element.tagName.toLowerCase()}.${element.className}`)
    const title = document.querySelector<HTMLElement>('#case-title')
    const lines = title
      ? [...title.querySelectorAll<HTMLElement>('[data-metrics]')].map(
          (line) => line.getBoundingClientRect().width - title.getBoundingClientRect().width,
        )
      : []
    return { scrollWidth: document.documentElement.scrollWidth, offenders, lines }
  }, deviceWidth)
  expect(layout.scrollWidth, `page wider than ${deviceWidth}px: ${layout.offenders.join(', ')}`).toBeLessThanOrEqual(deviceWidth)
  expect(layout.lines.length).toBeGreaterThan(0)
  for (const delta of layout.lines) expect(Math.abs(delta), `title line off by ${delta}px`).toBeLessThanOrEqual(1)

  await page.screenshot({ path: `test-results/screens/${testInfo.project.name}-case.png`, fullPage: true })
  expect(errors).toEqual([])
})
