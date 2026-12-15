import { describe, expect, it } from 'vitest'
import { createGrid, sampleField, traceContours, type PathSink } from '../../src/components/Backdrop/contours.ts'
import { createNoise3D } from '../../src/components/Backdrop/noise.ts'

/** Collects segments as point pairs. */
function collector() {
  const points: Array<[number, number]> = []
  const sink: PathSink = {
    moveTo: (x, y) => void points.push([x, y]),
    lineTo: (x, y) => void points.push([x, y]),
  }
  return { sink, points }
}

describe('traceContours', () => {
  it('traces a circle around a cone at the right radius', () => {
    const grid = createGrid(200, 200, 5)
    const stride = grid.cols + 1
    for (let r = 0; r <= grid.rows; r++) {
      for (let c = 0; c <= grid.cols; c++) {
        // Height falls by 1 per 10px from the centre (100, 100).
        grid.values[r * stride + c] = -Math.hypot(c * 5 - 100, r * 5 - 100) / 10
      }
    }
    const { sink, points } = collector()
    // Only the level at -4.95 (radius 49.5px, which never lands exactly on a sample): k = -5.
    const segments = traceContours(grid, 0.05, 1, (k) => (k === -5 ? sink : null))
    expect(segments).toBeGreaterThan(30)
    for (const [x, y] of points) expect(Math.abs(Math.hypot(x - 100, y - 100) - 49.5)).toBeLessThan(0.5)
    // A closed curve: every end point is shared by two segments.
    const key = ([x, y]: [number, number]) => `${x.toFixed(3)},${y.toFixed(3)}`
    const counts = new Map<string, number>()
    for (const point of points) counts.set(key(point), (counts.get(key(point)) ?? 0) + 1)
    expect([...counts.values()].every((count) => count === 2)).toBe(true)
  })

  it('writes nothing for a flat field', () => {
    const grid = createGrid(100, 60, 10)
    grid.values.fill(0.3)
    const { sink, points } = collector()
    expect(traceContours(grid, 0, 0.13, () => sink)).toBe(0)
    expect(points).toHaveLength(0)
  })

  it('separates saddle cells consistently with their mean', () => {
    // One cell, top-right and bottom-left high, mean above the level: two segments that cut off
    // the low corners (top-left and bottom-right).
    // Row-major samples: [top-left, top-right, bottom-left, bottom-right].
    const grid = { cols: 1, rows: 1, cell: 10, values: new Float32Array([0, 1, 1, 0]) }
    const { sink, points } = collector()
    expect(traceContours(grid, 0.45, 1, () => sink)).toBe(2)
    expect(points.map(([x, y]) => [Number(x.toFixed(3)), Number(y.toFixed(3))])).toEqual([
      [4.5, 0],
      [0, 4.5],
      [5.5, 10],
      [10, 5.5],
    ])
  })
})

describe('sampleField', () => {
  const noise = createNoise3D(7)
  const still = { time: 0, offsetY: 0, hill: { x: 0, y: 0, strength: 0, radius: 100 }, ripples: [] }

  it('is deterministic for the same moment', () => {
    const a = createGrid(120, 80, 10)
    const b = createGrid(120, 80, 10)
    sampleField(a, noise, still)
    sampleField(b, noise, still)
    expect(a.values).toEqual(b.values)
  })

  it('raises the terrain under the pointer', () => {
    const flat = createGrid(200, 200, 10)
    const raised = createGrid(200, 200, 10)
    sampleField(flat, noise, still)
    sampleField(raised, noise, { ...still, hill: { x: 100, y: 100, strength: 1, radius: 40 } })
    const centre = 10 * (raised.cols + 1) + 10
    expect(raised.values[centre] - flat.values[centre]).toBeCloseTo(1, 5)
    expect(raised.values[0] - flat.values[0]).toBeLessThan(0.01)
  })
})

describe('createNoise3D', () => {
  it('repeats for a seed and stays within about [-1, 1]', () => {
    const a = createNoise3D(42)
    const b = createNoise3D(42)
    const c = createNoise3D(43)
    let differs = false
    for (let i = 0; i < 500; i++) {
      const x = i * 0.137
      const y = i * 0.071
      const z = i * 0.029
      expect(a(x, y, z)).toBe(b(x, y, z))
      expect(Math.abs(a(x, y, z))).toBeLessThanOrEqual(1.05)
      if (a(x, y, z) !== c(x, y, z)) differs = true
    }
    expect(differs).toBe(true)
  })
})
