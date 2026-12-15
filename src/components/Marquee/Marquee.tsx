import { Fragment, useEffect, useRef, useState } from 'react'
import { useI18n } from '../../i18n/context.ts'
import { cx, usePrefersReducedMotion } from '../../lib/hooks.ts'
import { SpecOverlay } from '../../spec/SpecOverlay.tsx'
import styles from './Marquee.module.css'

/** CSS px per second at playback rate 1. */
const SPEED = 64

/**
 * The brief's typographic ticker. Speed and direction follow the visitor's scroll velocity,
 * it can be paused (WCAG 2.2.2), and it stands still under reduced motion.
 */
export function Marquee() {
  const { m } = useI18n()
  const reduced = usePrefersReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const groupRef = useRef<HTMLDivElement>(null)
  const animationRef = useRef<Animation | null>(null)
  const [paused, setPaused] = useState(false)
  const pausedRef = useRef(paused)

  useEffect(() => {
    pausedRef.current = paused
    const animation = animationRef.current
    if (!animation) return
    if (paused) animation.pause()
    else animation.play()
  }, [paused])

  useEffect(() => {
    const track = trackRef.current
    const group = groupRef.current
    if (!track || !group || reduced || typeof track.animate !== 'function') return

    let animation: Animation | null = null
    let distance = 0
    let rate = 1
    let target = 1
    let frame = 0
    let lastY = window.scrollY
    let lastTime = performance.now()

    const build = () => {
      const next = group.getBoundingClientRect().width
      if (next <= 0 || Math.abs(next - distance) < 1) return
      const timing = animation?.effect?.getTiming()
      const progress = animation && timing ? Number(animation.currentTime ?? 0) / Number(timing.duration || 1) : 0
      animation?.cancel()
      distance = next
      const duration = (distance / SPEED) * 1000
      animation = track.animate(
        [{ transform: 'translate3d(0, 0, 0)' }, { transform: `translate3d(${-distance}px, 0, 0)` }],
        { duration, iterations: Infinity },
      )
      animation.currentTime = (((progress % 1) + 1) % 1) * duration
      animation.playbackRate = rate
      if (pausedRef.current) animation.pause()
      animationRef.current = animation
    }

    const tick = () => {
      frame = 0
      const base = target < 0 ? -1 : 1
      rate += (target - rate) * 0.1
      target += (base - target) * 0.05
      if (animation) animation.playbackRate = rate
      if (Math.abs(target - rate) > 0.005 || Math.abs(target - base) > 0.005) frame = requestAnimationFrame(tick)
    }

    const onScroll = () => {
      const now = performance.now()
      const y = window.scrollY
      const velocity = (y - lastY) / Math.max(16, now - lastTime)
      lastY = y
      lastTime = now
      if (velocity === 0) return
      target = Math.sign(velocity) * Math.min(1 + Math.abs(velocity) * 3, 6)
      if (!frame) frame = requestAnimationFrame(tick)
    }

    build()
    const observer = new ResizeObserver(build)
    observer.observe(group)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
      animation?.cancel()
      animationRef.current = null
    }
  }, [reduced])

  const group = (measured: boolean) => (
    <div className={styles.group} ref={measured ? groupRef : undefined}>
      {m.ticker.items.map((item) => (
        <Fragment key={item}>
          <span className={styles.item}>{item}</span>
          <span className={styles.separator}>—</span>
        </Fragment>
      ))}
    </div>
  )

  return (
    <section ref={sectionRef} className={styles.marquee} aria-label={m.ticker.label}>
      <p className="sr-only">{m.ticker.items.join(', ')}</p>
      <div className={styles.viewport} aria-hidden="true">
        <div ref={trackRef} className={cx('display', styles.track)}>
          {group(true)}
          {group(false)}
          {group(false)}
        </div>
      </div>
      {!reduced && (
        <div className={cx('container', styles.controls)}>
          <button
            type="button"
            className={styles.pause}
            onClick={() => setPaused((value) => !value)}
            aria-label={paused ? m.ticker.play : m.ticker.pause}
          >
            <svg viewBox="0 0 12 12" aria-hidden="true" focusable="false">
              {paused ? (
                <path d="M3 1.5v9l7.5-4.5z" fill="currentColor" />
              ) : (
                <>
                  <rect x="2.5" y="1.5" width="2.5" height="9" fill="currentColor" />
                  <rect x="7" y="1.5" width="2.5" height="9" fill="currentColor" />
                </>
              )}
            </svg>
          </button>
        </div>
      )}
      <SpecOverlay target={sectionRef} name="<Marquee />" detail="WAAPI  rate follows scroll" inside />
    </section>
  )
}
