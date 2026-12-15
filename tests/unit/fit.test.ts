import { describe, expect, it } from 'vitest'
import { pickLines } from '../../src/components/FitLines/useFitLines.ts'
import { refineStretch, solveFit, type Measure } from '../../src/lib/fit.ts'

// A font whose characters are 55px wide at 62% width and 85px at 125% (at 100px size), linear in between.
const linear: Measure = (text, stretch) => text.length * (55 + ((stretch - 62) / 63) * 30)
const renderedWidth = (text: string, line: { stretch: number; size: number }) => (linear(text, line.stretch) * line.size) / 100

describe('solveFit', () => {
  it('makes every line span the container exactly', () => {
    const lines = ['Designing interfaces.', 'Engineering solutions.']
    const result = solveFit(1200, lines, linear)
    result.lines.forEach((line, index) => {
      expect(renderedWidth(lines[index], line)).toBeCloseTo(1200, 0)
    })
  })

  it('sets the widest line at the preferred width and stretches shorter lines', () => {
    const lines = ['Designing', 'interfaces.']
    const result = solveFit(335, lines, linear)
    expect(result.lines[1].stretch).toBeCloseTo(80, 1)
    expect(result.lines[0].stretch).toBeGreaterThan(result.lines[1].stretch)
    expect(result.lines[0].size).toBe(result.lines[1].size)
  })

  it('keeps the width axis inside its range and lets a very short line grow, within a limit', () => {
    const result = solveFit(1200, ['A', 'Engineering solutions.'], linear)
    expect(result.lines[0].stretch).toBe(125)
    expect(result.lines[0].size).toBeLessThanOrEqual(result.size * 1.6 + 0.01)
  })

  it('shrinks a line that cannot fit even at the narrowest width', () => {
    const lines = ['Engineering solutions.']
    const result = solveFit(100, lines, linear, { minSize: 28 })
    expect(result.lines[0].stretch).toBe(62)
    expect(renderedWidth(lines[0], result.lines[0])).toBeCloseTo(100, 0)
  })

  it('returns safe defaults when there is no room', () => {
    const result = solveFit(0, ['x', 'y'], linear)
    expect(result.lines).toHaveLength(2)
    expect(result.lines.every((line) => line.size === 28)).toBe(true)
  })
})

describe('refineStretch', () => {
  it('moves the stretch toward the target width', () => {
    expect(refineStretch(80, 990, 1000, 10)).toBe(81)
    expect(refineStretch(80, 1000.5, 1000, 4)).toBe(79.875)
    expect(refineStretch(80, 1010, 1000, 10)).toBe(79)
  })

  it('clamps to the axis range and ignores a flat slope', () => {
    expect(refineStretch(124, 900, 1000, 10)).toBe(125)
    expect(refineStretch(80, 900, 1000, 0)).toBe(80)
  })
})

describe('pickLines', () => {
  const set = { wide: ['Two lines.'], narrow: ['Four', 'lines.'], breakpoint: 720, portraitUntil: 1100 }

  it('uses narrow lines below the breakpoint', () => {
    expect(pickLines(set, 335, { width: 375, height: 667 })).toBe(set.narrow)
  })

  it('keeps narrow lines on portrait tablets', () => {
    expect(pickLines(set, 754, { width: 834, height: 1194 })).toBe(set.narrow)
  })

  it('uses wide lines on landscape and desktop screens', () => {
    expect(pickLines(set, 1110, { width: 1194, height: 834 })).toBe(set.wide)
    expect(pickLines(set, 1325, { width: 1440, height: 900 })).toBe(set.wide)
  })
})
