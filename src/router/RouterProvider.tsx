import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { RouterContext, type NavigateOptions } from './context.ts'
import { parsePath } from './routes.ts'

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

interface RouterProviderProps {
  /** Server rendering: the URL being prerendered. Omitted in the browser. */
  url?: string
  children: ReactNode
}

/**
 * A small History-API router: four route shapes, real URLs, prerendered on the server and
 * hydrated in the browser. Navigation never reloads the page.
 */
export function RouterProvider({ url, children }: RouterProviderProps) {
  const [location, setLocation] = useState(() => {
    if (url !== undefined) return parsePath(new URL(url, 'https://example.invalid').pathname)
    return parsePath(window.location.pathname, window.location.hash)
  })
  // Incremented on every in-app navigation so the scroll effect knows when to act.
  const [navigation, setNavigation] = useState({ count: 0, pathChanged: false })
  const pathRef = useRef(location.path)

  useEffect(() => {
    const onPopState = () => {
      const next = parsePath(window.location.pathname, window.location.hash)
      pathRef.current = next.path
      flushSync(() => setLocation(next))
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigate = useCallback((to: string, options: NavigateOptions = {}) => {
    const target = new URL(to, window.location.href)
    if (target.origin !== window.location.origin) {
      window.location.assign(target.href)
      return
    }
    const next = parsePath(target.pathname, target.hash)
    const pathChanged = next.path !== pathRef.current
    const nextUrl = `${next.path}${target.search}${target.hash}`
    if (options.replace) window.history.replaceState(null, '', nextUrl)
    else window.history.pushState(null, '', nextUrl)
    pathRef.current = next.path
    setLocation(next)
    setNavigation((previous) => ({ count: previous.count + 1, pathChanged }))
  }, [])

  // After an in-app navigation: go to the #hash target, or to the top of a new page.
  useIsomorphicLayoutEffect(() => {
    if (navigation.count === 0) return
    const id = decodeURIComponent(location.hash.slice(1))
    const target = id ? document.getElementById(id) : null
    // A new page starts at its top (or its #target) at once; in-page jumps follow the CSS scroll-behavior.
    const behavior: ScrollBehavior = navigation.pathChanged ? 'instant' : 'auto'
    if (target) target.scrollIntoView({ behavior })
    else if (navigation.pathChanged) window.scrollTo({ top: 0, left: 0, behavior })
    if (navigation.pathChanged) {
      const focusTarget = target ?? document.getElementById('content')
      if (focusTarget && !focusTarget.hasAttribute('tabindex')) focusTarget.setAttribute('tabindex', '-1')
      focusTarget?.focus({ preventScroll: true })
    }
  }, [navigation])

  const value = useMemo(() => ({ location, navigate }), [location, navigate])
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
}
