import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { SpecContext } from './context.ts'
import { GridOverlay } from './GridOverlay.tsx'

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  return target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)
}

/** "Inspect" mode: reveals the grid, live type metrics and component names across the site. */
export function SpecProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(false)
  const toggle = useCallback(() => setEnabled((value) => !value), [])

  useEffect(() => {
    document.documentElement.dataset.inspect = enabled ? 'on' : 'off'
  }, [enabled])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== 'i' || event.metaKey || event.ctrlKey || event.altKey) return
      if (isTypingTarget(event.target)) return
      toggle()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [toggle])

  const value = useMemo(() => ({ enabled, toggle }), [enabled, toggle])
  return (
    <SpecContext.Provider value={value}>
      {children}
      {enabled && <GridOverlay />}
    </SpecContext.Provider>
  )
}

