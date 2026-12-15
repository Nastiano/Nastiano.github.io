/**
 * Offset that keeps a repeating pattern drawn inside a moving element aligned with the same
 * pattern drawn from the viewport origin. `position` is the element's left (or top) edge.
 */
export function patternPhase(position: number, step: number): number {
  if (!(step > 0)) return 0
  const phase = -(((position % step) + step) % step)
  return phase === 0 ? 0 : phase
}
