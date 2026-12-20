import { useLayoutEffect, useState, type RefObject } from 'react'
import { DEFAULT_FIT, refineStretch, solveFit, type FitOptions, type FitResult } from '../../lib/fit.ts'

const DISPLAY_FONT = '800 100px "Archivo Variable"'
const FONT_TIMEOUT_MS = 1500

let displayFontReady: Promise<void> | null = null

/** Resolves when the display font is usable, or after a timeout so the page never waits forever. */
function waitForDisplayFont(): Promise<void> {
  if (displayFontReady) return displayFontReady
  const fonts = typeof document !== 'undefined' ? document.fonts : undefined
  if (!fonts || typeof fonts.load !== 'function') {
    displayFontReady = Promise.resolve()
    return displayFontReady
  }
  const loaded = fonts.load(DISPLAY_FONT).then(
    () => undefined,
    () => undefined,
  )
  const timeout = new Promise<void>((resolve) => setTimeout(resolve, FONT_TIMEOUT_MS))
  displayFontReady = Promise.race([loaded, timeout])
  return displayFontReady
}

export interface LineSet {
  /** Lines used at or above `breakpoint` (container width in CSS px). */
  wide: readonly string[]
  /** Lines used below `breakpoint`; defaults to `wide`. */
  narrow?: readonly string[]
  breakpoint?: number
  /** Portrait screens (taller than wide) keep the narrow lines up to this container width. */
  portraitUntil?: number
}

export interface FitState {
  fit: FitResult | null
  width: number
  lines: readonly string[]
}

export function pickLines(set: LineSet, width: number, viewport = { width: 0, height: 0 }): readonly string[] {
  if (!set.narrow) return set.wide
  if (width < (set.breakpoint ?? 720)) return set.narrow
  const portrait = viewport.height > viewport.width
  return portrait && set.portraitUntil && width < set.portraitUntil ? set.narrow : set.wide
}

/**
 * Measures the lines inside `ref` with a hidden probe and returns the size and width-axis value
 * that make each line span the element exactly. Chooses the wide or narrow line set from the
 * element's own width, and re-fits on resize and when fonts finish loading.
 */
export function useFitLines(ref: RefObject<HTMLElement | null>, set: LineSet, options?: Partial<FitOptions>): FitState {
  const setKey = JSON.stringify([set.wide, set.narrow ?? null, set.breakpoint ?? 720, set.portraitUntil ?? 0])
  const optionsKey = JSON.stringify(options ?? {})
  const [state, setState] = useState<FitState>({ fit: null, width: 0, lines: set.wide })

  useLayoutEffect(() => {
    const host = ref.current
    if (!host) return
    const [wide, narrow, breakpoint, portraitUntil] = JSON.parse(setKey) as [string[], string[] | null, number, number]
    const lineSet: LineSet = { wide, narrow: narrow ?? undefined, breakpoint, portraitUntil }
    const o: FitOptions = { ...DEFAULT_FIT, ...(JSON.parse(optionsKey) as Partial<FitOptions>) }

    let frame = 0
    let disposed = false
    let ready = false
    let lastWidth = -1

    const probe = document.createElement('span')
    probe.className = 'display'
    probe.setAttribute('aria-hidden', 'true')
    Object.assign(probe.style, {
      position: 'absolute',
      left: '0',
      top: '0',
      visibility: 'hidden',
      whiteSpace: 'nowrap',
      fontSize: '100px',
      pointerEvents: 'none',
      // Under reduced motion the global 1ms transition would animate font-variation-settings, so a synchronous
      // measurement would still see the previous width axis. The probe must change instantly.
      transition: 'none',
    })
    host.appendChild(probe)

    const measureAt = (text: string, stretch: number, size: number): number => {
      probe.style.fontSize = `${size}px`
      // font-variation-settings keeps full precision; Chrome quantises font-stretch to 0.25% steps.
      probe.style.fontVariationSettings = `"wdth" ${stretch}`
      probe.textContent = text
      return probe.getBoundingClientRect().width
    }
    const measure = (text: string, stretch: number): number => measureAt(text, stretch, 100)

    const run = () => {
      frame = 0
      if (disposed || !ready) return
      const width = host.getBoundingClientRect().width
      if (width <= 0) return
      lastWidth = width
      const lines = pickLines(lineSet, width, { width: window.innerWidth, height: window.innerHeight })
      const solved = solveFit(width, lines, measure, o)
      // Correct the linear estimate against real measurements at the final size (secant steps).
      const fitted = solved.lines.map((line, index) => {
        const text = lines[index]
        const widthAt = (stretch: number) => measureAt(text, stretch, line.size)
        const lo = Math.max(o.minStretch, line.stretch - 1)
        const hi = Math.min(o.maxStretch, line.stretch + 1)
        const slope = hi > lo ? (widthAt(hi) - widthAt(lo)) / (hi - lo) : 0
        let stretch = line.stretch
        for (let step = 0; step < 4; step++) {
          const measured = widthAt(stretch)
          if (Math.abs(measured - width) < 0.35) break
          const next = refineStretch(stretch, measured, width, slope, o.minStretch, o.maxStretch)
          if (next === stretch) break
          stretch = next
        }
        return { ...line, stretch }
      })
      // An idle probe must not keep 100px text in the layout (it would widen the page).
      probe.textContent = ''
      setState({ fit: { size: solved.size, lines: fitted }, width, lines })
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(run)
    }

    const observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width ?? host.clientWidth
      if (Math.abs(width - lastWidth) > 0.5) schedule()
    })
    observer.observe(host)

    const onFontsLoaded = () => {
      lastWidth = -1
      schedule()
    }
    const fonts = document.fonts
    fonts?.addEventListener?.('loadingdone', onFontsLoaded)

    void waitForDisplayFont().then(() => {
      if (disposed) return
      ready = true
      schedule()
    })

    return () => {
      disposed = true
      if (frame) cancelAnimationFrame(frame)
      observer.disconnect()
      fonts?.removeEventListener?.('loadingdone', onFontsLoaded)
      probe.remove()
    }
  }, [ref, setKey, optionsKey])

  return state
}
