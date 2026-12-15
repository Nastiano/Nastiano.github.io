import { describe, expect, it } from 'vitest'
import { patternPhase } from '../../src/lib/pattern.ts'

describe('patternPhase', () => {
  it('cancels the part of the position that is not a whole step', () => {
    expect(patternPhase(50, 24)).toBe(-2)
    expect(patternPhase(48, 24)).toBe(0)
  })

  it('handles positions left of or above the viewport', () => {
    expect(patternPhase(-10, 24)).toBe(-14)
  })

  it('keeps dots aligned: element edge plus phase always lands on the grid', () => {
    for (const left of [-300.5, -24, 0, 7.25, 333, 1024.75]) {
      const origin = left + patternPhase(left, 24)
      expect(Math.abs(origin / 24 - Math.round(origin / 24))).toBeLessThan(1e-9)
    }
  })

  it('ignores an invalid step', () => {
    expect(patternPhase(50, 0)).toBe(0)
  })
})
