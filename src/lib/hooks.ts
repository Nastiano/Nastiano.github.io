import { useEffect, useState, useSyncExternalStore, type RefObject } from 'react'

function subscribeToQuery(query: string) {
  return (onChange: () => void) => {
    if (typeof window === 'undefined' || !window.matchMedia) return () => {}
    const list = window.matchMedia(query)
    list.addEventListener('change', onChange)
    return () => list.removeEventListener('change', onChange)
  }
}

export function useMediaQuery(query: string, serverValue = false): boolean {
  return useSyncExternalStore(
    subscribeToQuery(query),
    () => (typeof window !== 'undefined' && window.matchMedia ? window.matchMedia(query).matches : serverValue),
    () => serverValue,
  )
}

export const usePrefersReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)')
export const useFinePointer = () => useMediaQuery('(hover: hover) and (pointer: fine)')

export interface Size {
  width: number
  height: number
}

/** Observes an element's border-box size. Pass `enabled = false` to stop observing. */
export function useElementSize<T extends Element>(ref: RefObject<T | null>, enabled = true): Size {
  const [size, setSize] = useState<Size>({ width: 0, height: 0 })
  useEffect(() => {
    const element = ref.current
    if (!element || !enabled) return
    const update = () => {
      const rect = element.getBoundingClientRect()
      setSize((previous) =>
        previous.width === rect.width && previous.height === rect.height
          ? previous
          : { width: rect.width, height: rect.height },
      )
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref, enabled])
  return size
}

export function useDevicePixelRatio(): number {
  const [dpr, setDpr] = useState(() => (typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1))
  useEffect(() => {
    let list: MediaQueryList | null = null
    const watch = () => {
      list?.removeEventListener('change', onChange)
      list = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`)
      list.addEventListener('change', onChange)
    }
    function onChange() {
      setDpr(window.devicePixelRatio || 1)
      watch()
    }
    watch()
    return () => list?.removeEventListener('change', onChange)
  }, [])
  return dpr
}

export const cx = (...names: Array<string | false | null | undefined>): string => names.filter(Boolean).join(' ')
