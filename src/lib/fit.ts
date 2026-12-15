/**
 * Line fitting with a variable font's width axis.
 *
 * Every display line is set at one shared size and stretched (or condensed) along the
 * width axis until it spans the container exactly. Letter-spacing is never touched.
 * The solver is pure: callers pass a `measure` callback, so it runs in tests without a DOM.
 */

export interface FitOptions {
  /** Lowest value of the font's width axis, in percent. */
  minStretch: number
  /** Highest value of the font's width axis, in percent. */
  maxStretch: number
  /** Width used for the longest line when choosing the shared size. */
  preferredStretch: number
  minSize: number
  maxSize: number
  /** How much a short line may grow beyond the shared size once it reaches maxStretch. */
  maxLineGrowth: number
}

export const DEFAULT_FIT: FitOptions = {
  minStretch: 62,
  maxStretch: 125,
  preferredStretch: 80,
  minSize: 28,
  maxSize: 280,
  maxLineGrowth: 1.6,
}

export interface FitLine {
  /** font-stretch in percent */
  stretch: number
  /** font-size in CSS px */
  size: number
}

export interface FitResult {
  size: number
  lines: FitLine[]
}

/** Returns the width in CSS px of `text` set at 100px with the given stretch. */
export type Measure = (text: string, stretch: number) => number

export const round = (value: number, digits = 2): number => {
  const factor = 10 ** digits
  return Math.round(value * factor) / factor
}

export const clamp = (value: number, min: number, max: number): number => Math.min(max, Math.max(min, value))

export function solveFit(
  containerWidth: number,
  lines: readonly string[],
  measure: Measure,
  options: Partial<FitOptions> = {},
): FitResult {
  const o = { ...DEFAULT_FIT, ...options }
  if (containerWidth <= 0 || lines.length === 0) {
    return { size: o.minSize, lines: lines.map(() => ({ stretch: o.preferredStretch, size: o.minSize })) }
  }

  const range = o.maxStretch - o.minStretch
  const samples = lines.map((line) => ({ lo: measure(line, o.minStretch), hi: measure(line, o.maxStretch) }))
  const widthAt = (index: number, stretch: number): number => {
    const { lo, hi } = samples[index]
    return lo + ((stretch - o.minStretch) / range) * (hi - lo)
  }

  const widest = Math.max(...samples.map((_, index) => widthAt(index, o.preferredStretch)))
  const size = clamp((100 * containerWidth) / widest, o.minSize, o.maxSize)
  const target = (100 * containerWidth) / size

  const fitted = samples.map(({ lo, hi }): FitLine => {
    if (hi <= lo) return { stretch: o.preferredStretch, size }
    const stretch = o.minStretch + ((target - lo) * range) / (hi - lo)
    if (stretch < o.minStretch) return { stretch: o.minStretch, size: (100 * containerWidth) / lo }
    if (stretch > o.maxStretch) {
      return { stretch: o.maxStretch, size: Math.min(size * o.maxLineGrowth, (100 * containerWidth) / hi) }
    }
    return { stretch, size }
  })

  return { size: round(size), lines: fitted.map((line) => ({ stretch: round(line.stretch), size: round(line.size) })) }
}

/** One secant step that corrects a stretch value with a real measurement. */
export function refineStretch(
  stretch: number,
  measuredWidth: number,
  targetWidth: number,
  slopePerUnit: number,
  min = DEFAULT_FIT.minStretch,
  max = DEFAULT_FIT.maxStretch,
): number {
  if (!(slopePerUnit > 0)) return stretch
  return round(clamp(stretch + (targetWidth - measuredWidth) / slopePerUnit, min, max), 3)
}
