import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/archivo/wdth.css'
import '@fontsource-variable/jetbrains-mono/index.css'
import './styles/tokens.css'
import './styles/base.css'
import { App } from './App.tsx'
import { installHairline } from './lib/hairline.ts'
import { normalisePath } from './router/routes.ts'

installHairline()

const container = document.getElementById('root')
if (!container) throw new Error('Missing #root element')

const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Hydrate only when the static HTML was rendered for this exact path.
if (container.hasChildNodes() && container.dataset.path === normalisePath(window.location.pathname)) {
  hydrateRoot(container, app)
} else {
  container.replaceChildren()
  createRoot(container).render(app)
}
