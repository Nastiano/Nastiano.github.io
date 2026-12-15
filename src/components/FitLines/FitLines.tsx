import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react'
import type { FitOptions, FitResult } from '../../lib/fit.ts'
import { cx, usePrefersReducedMotion } from '../../lib/hooks.ts'
import { useFitLines, type LineSet } from './useFitLines.ts'
import styles from './FitLines.module.css'

type RevealMode = 'load' | 'view' | 'none'
type Phase = 'hidden' | 'revealing' | 'settled'

interface FitLinesProps extends LineSet {
  as?: 'h1' | 'h2' | 'p' | 'div'
  id?: string
  /** Accessible text of the whole block; the visual lines are hidden from assistive tech. */
  text: string
  className?: string
  reveal?: RevealMode
  /** Purely visual repetition (e.g. the footer name): hidden from assistive tech entirely. */
  decorative?: boolean
  options?: Partial<FitOptions>
  /** Called whenever the lines are (re)fitted. */
  onFit?: (fit: FitResult, width: number) => void
  /** Called once, when the lines start to appear (immediately under reduced motion). */
  onReveal?: () => void
  /** Overlays positioned against the fitted block (e.g. redlines). */
  children?: ReactNode
}

const STAGGER_MS = 90
const REVEAL_MS = 1000

/** Display lines fitted to the container on the font's width axis, with an optional masked reveal. */
export function FitLines({
  as = 'div',
  id,
  text,
  wide,
  narrow,
  breakpoint,
  portraitUntil,
  className,
  reveal = 'none',
  decorative = false,
  options,
  onFit,
  onReveal,
  children,
}: FitLinesProps) {
  const ref = useRef<HTMLElement>(null)
  const { fit, width, lines } = useFitLines(ref, { wide, narrow, breakpoint, portraitUntil }, options)
  const reduced = usePrefersReducedMotion()
  const [phase, setPhase] = useState<Phase>(reveal === 'none' ? 'settled' : 'hidden')
  const callbacks = useRef({ onFit, onReveal })

  useEffect(() => {
    callbacks.current = { onFit, onReveal }
  })

  useEffect(() => {
    if (fit) callbacks.current.onFit?.(fit, width)
  }, [fit, width])

  useEffect(() => {
    if (!fit || phase !== 'hidden') return
    if (reduced) {
      callbacks.current.onReveal?.()
      return
    }
    const start = () => {
      setPhase('revealing')
      callbacks.current.onReveal?.()
    }
    if (reveal === 'load') {
      const frame = requestAnimationFrame(start)
      return () => cancelAnimationFrame(frame)
    }
    const element = ref.current
    if (!element) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect()
          start()
        }
      },
      { threshold: 0.3 },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [fit, phase, reduced, reveal])

  useEffect(() => {
    if (phase !== 'revealing') return
    const timer = window.setTimeout(() => setPhase('settled'), REVEAL_MS + lines.length * STAGGER_MS + 80)
    return () => window.clearTimeout(timer)
  }, [phase, lines.length])

  // Under reduced motion the lines are shown in place, without the rise.
  const shownPhase: Phase | 'measuring' = !fit ? 'measuring' : reduced ? 'settled' : phase

  const content = (
    <>
      {!decorative && <span className="sr-only">{text}</span>}
      {lines.map((line, index) => {
        const metrics = fit?.lines[index]
        const style = {
          '--i': index,
          ...(metrics ? { fontSize: `${metrics.size}px`, fontVariationSettings: `"wdth" ${metrics.stretch}` } : null),
        } as CSSProperties
        return (
          <span key={`${index}:${line}`} className={styles.mask} aria-hidden="true">
            <span
              className={cx('display', styles.line)}
              style={style}
              data-metrics={metrics ? `wdth ${metrics.stretch.toFixed(2)}  ${Math.round(metrics.size)}px` : undefined}
            >
              {line}
            </span>
          </span>
        )
      })}
      {fit && children}
    </>
  )

  const longest = Math.max(1, ...lines.map((line) => line.length))
  const props = {
    id,
    style: { '--chars': longest } as CSSProperties,
    className: cx(styles.fit, className),
    'data-phase': shownPhase,
    'data-reveal': reveal,
    'aria-hidden': decorative || undefined,
  }

  switch (as) {
    case 'h1':
      return (
        <h1 ref={ref as RefObject<HTMLHeadingElement | null>} {...props}>
          {content}
        </h1>
      )
    case 'h2':
      return (
        <h2 ref={ref as RefObject<HTMLHeadingElement | null>} {...props}>
          {content}
        </h2>
      )
    case 'p':
      return (
        <p ref={ref as RefObject<HTMLParagraphElement | null>} {...props}>
          {content}
        </p>
      )
    default:
      return (
        <div ref={ref as RefObject<HTMLDivElement | null>} {...props}>
          {content}
        </div>
      )
  }
}
