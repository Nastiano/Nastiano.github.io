import { useEffect, useRef } from 'react'
import { site, type BackdropStyle } from '../../config/site.ts'
import { usePrefersReducedMotion } from '../../lib/hooks.ts'
import { ContourRenderer, RIPPLE, type ContourColours, type Hill } from './contours.ts'
import styles from './Backdrop.module.css'

/** About 30 frames a second is plenty for slow terrain and saves battery. */
const FRAME_MS = 1000 / 30
/** Canvas resolution is capped at 2×: sharper than the eye resolves behind content, half the pixels of 4×. */
const MAX_DPR = 2
/** Phones and tablets draw the faint lines at 1×: a third of the pixels, no visible difference behind content. */
const MAX_DPR_SMALL = 1
/** How far the terrain scrolls relative to the page (parallax). */
const PARALLAX = 0.3
const HILL_RADIUS = 150
/** With no mouse in use, a gentler hill wanders across the screen so the map keeps moving. */
const WANDER_STRENGTH = 0.55
const MOUSE_IDLE_MS = 2500
const TAP_HOLD_MS = 1200
const LIGHT_TAP_MS = 900

const cellFor = (width: number) => (width >= 1024 ? 12 : width >= 600 ? 11 : 10)
/** If frames take longer than this (ms), the canvas drops to 1× resolution, coarser cells and 20 fps. */
const SLOW_FRAME_MS = 9
/** The terrain starts moving on the visitor's first scroll, pointer or key, or after this long. */
const AUTOSTART_MS = 6000

/** "#rrggbb" plus alpha → a CSS colour the canvas understands. */
function withAlpha(hex: string, alpha: number): string {
  const value = hex.trim().replace('#', '')
  const full = value.length === 3 ? [...value].map((digit) => digit + digit).join('') : value
  const r = Number.parseInt(full.slice(0, 2), 16)
  const g = Number.parseInt(full.slice(2, 4), 16)
  const b = Number.parseInt(full.slice(4, 6), 16)
  return `rgb(${r} ${g} ${b} / ${alpha})`
}

function readColours(element: Element): ContourColours {
  const style = getComputedStyle(element)
  const read = (name: string) => style.getPropertyValue(name).trim()
  const number = (name: string, fallback: number) => {
    const value = Number.parseFloat(read(name))
    return Number.isFinite(value) ? value : fallback
  }
  const ink = read('--ink') || '#111111'
  return {
    line: withAlpha(ink, number('--contour-alpha', 0.12)),
    index: withAlpha(ink, number('--contour-index-alpha', 0.2)),
    highlight: withAlpha(read('--signal') || '#3155ff', number('--contour-highlight-alpha', 0.85)),
  }
}

const whenIdle = (callback: () => void): (() => void) => {
  // Safari has no requestIdleCallback.
  if (typeof window.requestIdleCallback === 'function') {
    const id = window.requestIdleCallback(callback, { timeout: 1500 })
    return () => window.cancelIdleCallback(id)
  }
  const id = window.setTimeout(callback, 200)
  return () => window.clearTimeout(id)
}

/**
 * The page background. Depending on `site.backdrop`: topographic contour lines whose terrain
 * slowly changes, rises under the pointer and ripples where a finger taps; soft coloured light
 * drifting behind the page; or both. Starts after the page has loaded, pauses with the tab, and
 * holds still (one static drawing) when reduced motion is requested. Decorative only.
 */
export function Backdrop({ variant = site.backdrop }: { variant?: BackdropStyle }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pointerLightRef = useRef<HTMLSpanElement>(null)
  const reduced = usePrefersReducedMotion()
  const withContours = variant !== 'light'
  const withLight = variant !== 'contours'

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const canvas = canvasRef.current
    const pointerLight = pointerLightRef.current
    const context = canvas?.getContext('2d') ?? null
    const renderer = context ? new ContourRenderer(context) : null

    let colours = readColours(root)
    let width = 0
    let height = 0
    let dpr = 0
    let frame = 0
    let last = 0
    let frameBudget = FRAME_MS
    let reducedQuality = false
    let averageCost = 0
    let measured = 0
    let started = 0
    let tapHoldUntil = 0
    let lightTimer = 0
    const pointer = { x: 0, y: 0, lastMouse: -Infinity }
    const hill: Hill = { x: window.innerWidth / 2, y: window.innerHeight / 2, strength: 0, radius: HILL_RADIUS }
    const light = { x: -9999, y: -9999, targetX: -9999, targetY: -9999 }
    let ripples: Array<{ x: number; y: number; start: number }> = []

    const resize = (): boolean => {
      if (!canvas || !renderer) return false
      const nextWidth = window.innerWidth
      // Mobile toolbars change the height while scrolling: keep headroom instead of reallocating.
      const viewHeight = Math.max(window.innerHeight, document.documentElement.clientHeight)
      const nextDpr = reducedQuality ? 1 : Math.min(window.devicePixelRatio || 1, nextWidth < 1024 ? MAX_DPR_SMALL : MAX_DPR)
      if (nextWidth === width && viewHeight <= height && nextDpr === dpr) return false
      width = nextWidth
      height = viewHeight + 120
      dpr = nextDpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      renderer.resize(width, height, dpr, cellFor(width) + (reducedQuality ? 4 : 0))
      return true
    }

    const draw = (now: number) => {
      if (!renderer) return
      const time = reduced ? 0 : (now - started) / 1000
      ripples = ripples.filter((ripple) => (now - ripple.start) / 1000 < RIPPLE.life)
      renderer.draw(
        {
          time,
          offsetY: reduced ? 0 : window.scrollY * PARALLAX,
          hill: reduced ? { ...hill, strength: 0 } : hill,
          ripples: ripples.map((ripple) => ({ x: ripple.x, y: ripple.y, age: (now - ripple.start) / 1000 })),
        },
        colours,
      )
    }

    const step = (now: number) => {
      const time = (now - started) / 1000
      const mouseActive = now - pointer.lastMouse < MOUSE_IDLE_MS
      const held = now < tapHoldUntil
      let targetX: number
      let targetY: number
      let targetStrength: number
      let follow: number
      if (mouseActive || held) {
        targetX = pointer.x
        targetY = pointer.y
        targetStrength = 1
        follow = held ? 0.35 : 0.2
      } else {
        // Slow figure-of-eight across the upper part of the screen.
        targetX = width * (0.5 + 0.34 * Math.sin(time * 0.11))
        targetY = window.innerHeight * (0.42 + 0.26 * Math.sin(time * 0.17 + 1.3))
        targetStrength = WANDER_STRENGTH
        follow = 0.03
      }
      hill.x += (targetX - hill.x) * follow
      hill.y += (targetY - hill.y) * follow
      hill.strength += (targetStrength - hill.strength) * 0.06

      if (pointerLight) {
        light.x += (light.targetX - light.x) * 0.12
        light.y += (light.targetY - light.y) * 0.12
        pointerLight.style.transform = `translate3d(${light.x}px, ${light.y}px, 0)`
      }
    }

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick)
      if (now - last < frameBudget - 2) return
      last = now
      step(now)
      const before = performance.now()
      draw(now)
      // Slow devices get a lighter drawing instead of a stuttering page.
      averageCost = averageCost * 0.8 + (performance.now() - before) * 0.2
      if (!reducedQuality && ++measured > 8 && averageCost > SLOW_FRAME_MS) {
        reducedQuality = true
        frameBudget = 50
        width = 0
        resize()
        root.dataset.quality = 'reduced'
      }
    }

    const showLight = (x: number, y: number, jump: boolean) => {
      if (!pointerLight || reduced) return
      light.targetX = x
      light.targetY = y
      if (jump || pointerLight.dataset.visible !== 'true') {
        light.x = x
        light.y = y
        pointerLight.style.transform = `translate3d(${x}px, ${y}px, 0)`
      }
      pointerLight.dataset.visible = 'true'
    }

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      pointer.x = event.clientX
      pointer.y = event.clientY
      pointer.lastMouse = performance.now()
      root.dataset.pointer = 'mouse'
      showLight(event.clientX, event.clientY, false)
    }

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') return
      const now = performance.now()
      pointer.x = event.clientX
      pointer.y = event.clientY
      tapHoldUntil = now + TAP_HOLD_MS
      root.dataset.pointer = 'touch'
      if (!reduced) ripples.push({ x: event.clientX, y: event.clientY, start: now })
      showLight(event.clientX, event.clientY, true)
      window.clearTimeout(lightTimer)
      lightTimer = window.setTimeout(() => {
        if (pointerLight) pointerLight.dataset.visible = 'false'
      }, LIGHT_TAP_MS)
    }

    const onLeave = () => {
      pointer.lastMouse = -Infinity
      root.dataset.pointer = 'none'
      if (pointerLight) pointerLight.dataset.visible = 'false'
    }

    const onResize = () => {
      if (resize() && reduced) draw(performance.now())
    }

    // Colours follow the theme toggle.
    const themeWatch = new MutationObserver(() => {
      colours = readColours(root)
      if (reduced) draw(performance.now())
    })
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    window.addEventListener('blur', onLeave)
    window.addEventListener('resize', onResize, { passive: true })

    // Once the page has loaded and the browser is idle, draw the first (still) frame. The animation
    // starts on the first sign of engagement, so loading the page never competes with it.
    let cancelIdle = () => {}
    let autostart = 0
    const engagement = ['pointermove', 'pointerdown', 'scroll', 'keydown', 'wheel'] as const
    const animate = () => {
      window.clearTimeout(autostart)
      engagement.forEach((type) => window.removeEventListener(type, animate))
      if (reduced || root.dataset.running === 'true') return
      started = performance.now()
      root.dataset.running = 'true'
      if (renderer) {
        frame = requestAnimationFrame(tick)
      } else if (withLight) {
        frame = requestAnimationFrame(function follow(now) {
          frame = requestAnimationFrame(follow)
          step(now)
        })
      }
    }
    const begin = () => {
      cancelIdle = whenIdle(() => {
        started = performance.now()
        resize()
        if (renderer && canvas) {
          draw(started)
          canvas.dataset.ready = 'true'
        }
        if (reduced) return
        engagement.forEach((type) => window.addEventListener(type, animate, { passive: true }))
        autostart = window.setTimeout(animate, AUTOSTART_MS)
      })
    }
    if (document.readyState === 'complete') begin()
    else window.addEventListener('load', begin, { once: true })

    return () => {
      cancelAnimationFrame(frame)
      cancelIdle()
      window.clearTimeout(autostart)
      engagement.forEach((type) => window.removeEventListener(type, animate))
      window.clearTimeout(lightTimer)
      themeWatch.disconnect()
      window.removeEventListener('load', begin)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerDown)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('blur', onLeave)
      window.removeEventListener('resize', onResize)
      root.dataset.running = 'false'
    }
  }, [reduced, withLight])

  return (
    <div
      ref={rootRef}
      className={styles.backdrop}
      data-variant={variant}
      data-pointer="none"
      data-running="false"
      data-testid="backdrop"
      aria-hidden="true"
    >
      {withLight && (
        <div className={styles.lights}>
          <span className={styles.light} />
          <span className={styles.light} />
          <span className={styles.light} />
          <span className={styles.light} />
          <span ref={pointerLightRef} className={styles.pointerLight} data-visible="false" />
        </div>
      )}
      {variant === 'light' && <div className={styles.dots} />}
      {withContours && <canvas ref={canvasRef} className={styles.canvas} data-ready="false" />}
      <div className={styles.grain} />
    </div>
  )
}
