import { defineConfig, devices } from '@playwright/test'

/**
 * Responsive QA across real phone, tablet and desktop profiles (viewport + device-pixel ratio).
 * Set PLAYWRIGHT_CHROMIUM_PATH to use an existing Chrome instead of Playwright's bundled browser.
 */
const executablePath = process.env.PLAYWRIGHT_CHROMIUM_PATH
const launchOptions = executablePath ? { executablePath, args: ['--no-sandbox'] } : undefined

const profile = (name: string, use: Record<string, unknown>) => ({
  name,
  use: { ...use, browserName: 'chromium' as const, launchOptions },
})

export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 45_000,
  workers: 2,
  reporter: [['list']],
  use: {
    baseURL: 'http://127.0.0.1:4173',
  },
  webServer: {
    command: 'npm run preview -- --port 4173 --strictPort --host 127.0.0.1',
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: true,
    timeout: 60_000,
  },
  projects: [
    profile('galaxy-s9-plus', devices['Galaxy S9+']),
    profile('galaxy-s24', devices['Galaxy S24']),
    profile('iphone-se', devices['iPhone SE (3rd gen)']),
    profile('iphone-17', devices['iPhone 17']),
    profile('pixel-7', devices['Pixel 7']),
    profile('iphone-17-pro-max', devices['iPhone 17 Pro Max']),
    profile('ipad-mini', devices['iPad Mini']),
    profile('ipad-pro-11', devices['iPad Pro 11']),
    profile('laptop-1x', { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 }),
    profile('laptop-2x', { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 }),
    profile('desktop-1080', { viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 }),
  ],
})
