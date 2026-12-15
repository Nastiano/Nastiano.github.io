import { cleanup } from '@testing-library/react'
import { afterEach, beforeEach, vi } from 'vitest'

// jsdom lacks several browser APIs the site relies on; provide inert stand-ins.

if (!window.matchMedia) {
  window.matchMedia = (query: string): MediaQueryList =>
    ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
    }) as MediaQueryList
}

class InertObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return []
  }
}

globalThis.ResizeObserver ??= InertObserver as unknown as typeof ResizeObserver
globalThis.IntersectionObserver ??= InertObserver as unknown as typeof IntersectionObserver

if (!document.fonts) {
  Object.defineProperty(document, 'fonts', {
    configurable: true,
    value: {
      load: () => Promise.resolve([]),
      ready: Promise.resolve(),
      addEventListener: () => {},
      removeEventListener: () => {},
    },
  })
}

window.scrollTo = vi.fn() as unknown as typeof window.scrollTo

// No canvas in jsdom: the backdrop sees "no 2D context" and draws nothing (instead of jsdom's warning).
HTMLCanvasElement.prototype.getContext = (() => null) as unknown as typeof HTMLCanvasElement.prototype.getContext

beforeEach(() => {
  localStorage.clear()
  document.documentElement.removeAttribute('data-theme')
  document.documentElement.lang = 'en'
  // Every test starts on the English home page.
  window.history.replaceState(null, '', '/')
})

afterEach(() => {
  cleanup()
})
