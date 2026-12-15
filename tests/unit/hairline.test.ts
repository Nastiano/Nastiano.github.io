import { describe, expect, it } from 'vitest'
import { computeHairline, snapStrokeWidth, snapToDevice } from '../../src/lib/hairline.ts'

describe('computeHairline', () => {
  it.each([
    [1, 1],
    [1.5, 0.667],
    [2, 0.5],
    [2.625, 0.381],
    [3, 0.667],
    [3.5, 0.571],
    [4.5, 0.444],
  ])('at %s× returns %spx', (dpr, expected) => {
    expect(computeHairline(dpr)).toBeCloseTo(expected, 3)
  })

  it('always lands on a whole number of device pixels', () => {
    for (const dpr of [1.25, 1.5, 2, 2.25, 2.625, 2.75, 3, 3.5, 4, 4.5]) {
      const devicePixels = computeHairline(dpr) * dpr
      expect(Math.abs(devicePixels - Math.round(devicePixels))).toBeLessThan(0.01)
    }
  })

  it('falls back to 1px for invalid ratios', () => {
    expect(computeHairline(Number.NaN)).toBe(1)
    expect(computeHairline(0)).toBe(1)
  })
})

describe('device-pixel snapping', () => {
  it('puts edges of filled shapes on device-pixel boundaries', () => {
    expect(snapToDevice(10.3, 2)).toBe(10.5)
    expect(snapToDevice(10.3, 3) * 3).toBeCloseTo(31, 6)
  })

  it('centres odd-width strokes on half device pixels', () => {
    const x = snapToDevice(10, 2, 0.5)
    expect((x * 2) % 1).toBeCloseTo(0.5, 6)
  })

  it('rounds stroke widths to whole device pixels', () => {
    expect(snapStrokeWidth(0.75, 3)).toBeCloseTo(2 / 3, 6)
    expect(snapStrokeWidth(0.75, 1)).toBe(1)
    expect(snapStrokeWidth(0.1, 2)).toBe(0.5)
  })
})
