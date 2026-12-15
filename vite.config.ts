import react from '@vitejs/plugin-react'
import type { Plugin } from 'vite'
import { defineConfig } from 'vitest/config'

/**
 * Preloads the display font so the hero can be fitted and revealed as early as possible.
 * The file name is hashed at build time, so the tag is injected after bundling.
 */
function preloadDisplayFont(): Plugin {
  let base = '/'
  return {
    name: 'preload-display-font',
    apply: 'build',
    configResolved(config) {
      base = config.base
    },
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        const font = Object.values(ctx.bundle ?? {}).find(
          (file) => file.type === 'asset' && /archivo-latin-wdth-normal.*\.woff2$/.test(file.fileName),
        )
        if (!font) return html
        return {
          html,
          tags: [
            {
              tag: 'link',
              attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `${base}${font.fileName}`, crossorigin: '' },
              injectTo: 'head-prepend',
            },
          ],
        }
      },
    },
  }
}

export default defineConfig({
  base: '/',
  plugins: [react(), preloadDisplayFont()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
    include: ['tests/unit/**/*.test.ts', 'tests/components/**/*.test.tsx'],
    css: { modules: { classNameStrategy: 'non-scoped' } },
  },
})
