/**
 * Hairlines that land on whole device pixels.
 *
 * Phones range from 2× to 4.5× device-pixel ratio. A 1 CSS px line is 3 physical pixels on a
 * 3× screen and looks heavy; 0.5px blurs on 2.625×. This picks a width of roughly half a CSS
 * pixel, rounded to a whole number of physical pixels, so separators stay crisp and similar in
 * physical thickness on every screen.
 */
export function computeHairline(devicePixelRatio: number): number {
  if (!Number.isFinite(devicePixelRatio) || devicePixelRatio <= 1) return 1
  const physicalPixels = Math.max(1, Math.round(devicePixelRatio * 0.5))
  return Math.round((physicalPixels / devicePixelRatio) * 1000) / 1000
}

/** Rounds a stroke width (CSS px) to a whole number of device pixels, at least one. */
export function snapStrokeWidth(cssWidth: number, devicePixelRatio: number): number {
  const dpr = devicePixelRatio > 0 ? devicePixelRatio : 1
  return Math.max(1, Math.round(cssWidth * dpr)) / dpr
}

/** Snaps a coordinate so a stroke of `strokeWidth` CSS px renders on whole device pixels. */
export function snapToDevice(value: number, devicePixelRatio: number, strokeWidth = 0): number {
  const dpr = devicePixelRatio > 0 ? devicePixelRatio : 1
  const strokeDevice = Math.max(1, Math.round(strokeWidth * dpr))
  const offset = strokeWidth > 0 && strokeDevice % 2 === 1 ? 0.5 : 0
  return (Math.round(value * dpr - offset) + offset) / dpr
}

/** Writes --hairline on <html> and keeps it current when the device-pixel ratio changes. */
export function installHairline(win: Window = window): () => void {
  const root = win.document.documentElement
  let query: MediaQueryList | null = null

  const apply = () => root.style.setProperty('--hairline', `${computeHairline(win.devicePixelRatio)}px`)
  const watch = () => {
    query?.removeEventListener('change', onChange)
    query = win.matchMedia(`(resolution: ${win.devicePixelRatio}dppx)`)
    query.addEventListener('change', onChange)
  }
  function onChange() {
    apply()
    watch()
  }

  apply()
  watch()
  return () => query?.removeEventListener('change', onChange)
}
