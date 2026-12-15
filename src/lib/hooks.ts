import { useEffect, useState, useSyncExternalStore, type RefObject } from 'react'

const noopSubscribe = () => () => {}

/** False during server rendering and hydration, true afterwards. */
export const useMounted = (): boolean =>
  useSyncExternalStore(noopSubscribe, () => true, () => false)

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

/** Becomes true once the element comes within `margin` of the viewport, and stays true. */
export function useNearViewport<T extends Element>(ref: RefObject<T | null>, margin = '400px'): boolean {
  const [near, setNear] = useState(false)
  useEffect(() => {
    const element = ref.current
    if (!element || near) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect()
          setNear(true)
        }
      },
      { rootMargin: margin },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref, margin, near])
  return near
}

function subscribeDevicePixelRatio(callback: () => void): () => void {
  let list: MediaQueryList | null = null
  const watch = () => {
    list?.removeEventListener('change', onChange)
    list = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`)
    list.addEventListener('change', onChange)
  }
  function onChange() {
    watch()
    callback()
  }
  watch()
  return () => list?.removeEventListener('change', onChange)
}

/** Device-pixel ratio, updated when the window moves to another screen or the page is zoomed. 1 on the server. */
export const useDevicePixelRatio = (): number =>
  useSyncExternalStore(subscribeDevicePixelRatio, () => window.devicePixelRatio || 1, () => 1)

export const cx = (...names: Array<string | false | null | undefined>): string => names.filter(Boolean).join(' ')
