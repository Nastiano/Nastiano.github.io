import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { App } from './App.tsx'

/** Renders one URL to HTML at build time (scripts/prerender.mjs). */
export function render(url: string): string {
  return renderToString(
    <StrictMode>
      <App url={url} />
    </StrictMode>,
  )
}

export { prerenderPages } from './router/routes.ts'
export { llmsTxt, pageMeta, renderHead, robotsTxt, sitemapXml } from './seo/meta.ts'
