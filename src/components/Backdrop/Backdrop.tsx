import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../../lib/hooks.ts'
import { patternPhase } from '../../lib/pattern.ts'
import styles from './Backdrop.module.css'

/** How long a tap keeps the glow visible on touch screens. */
const TAP_GLOW_MS = 700

/**
 * The page canvas: a fixed dot grid the content scrolls over, a fine paper grain, and an
 * "inspector" glow that follows the mouse (or appears where a finger taps), revealing the grid in
 * signal blue. Purely decorative and hidden from assistive technology.
 */
export function Backdrop() {
  const spotRef = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const spot = spotRef.current
    if (!spot) return

    const style = getComputedStyle(spot)
    const step = Number.parseFloat(style.getPropertyValue('--dot-step')) || 24
    const radius = spot.offsetWidth / 2 || 240

    let x = -9999
    let y = -9999
    let targetX = x
    let targetY = y
    let frame = 0
    let hideTimer = 0

    const place = () => {
      const left = x - radius
      const top = y - radius
      spot.style.transform = `translate3d(${left}px, ${top}px, 0)`
      spot.style.backgroundPosition = `${patternPhase(left, step)}px ${patternPhase(top, step)}px`
    }

    const render = () => {
      frame = 0
      const ease = reduced ? 1 : 0.22
      x += (targetX - x) * ease
      y += (targetY - y) * ease
      place()
      if (Math.abs(targetX - x) > 0.3 || Math.abs(targetY - y) > 0.3) frame = requestAnimationFrame(render)
    }

    const show = (clientX: number, clientY: number, jump: boolean) => {
      targetX = clientX
      targetY = clientY
      if (jump || spot.dataset.visible !== 'true') {
        x = clientX
        y = clientY
        place()
      }
      spot.dataset.visible = 'true'
      if (!frame) frame = requestAnimationFrame(render)
    }

    const hide = () => {
      spot.dataset.visible = 'false'
    }

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') show(event.clientX, event.clientY, false)
    }

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') return
      show(event.clientX, event.clientY, true)
      window.clearTimeout(hideTimer)
      hideTimer = window.setTimeout(hide, TAP_GLOW_MS)
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    document.documentElement.addEventListener('pointerleave', hide)
    window.addEventListener('blur', hide)
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.clearTimeout(hideTimer)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerDown)
      document.documentElement.removeEventListener('pointerleave', hide)
      window.removeEventListener('blur', hide)
    }
  }, [reduced])

  return (
    <div className={styles.backdrop} aria-hidden="true">
      <div className={styles.dots} />
      <div ref={spotRef} className={styles.spot} data-visible="false" data-testid="backdrop-spot" />
      <div className={styles.grain} />
    </div>
  )
}
