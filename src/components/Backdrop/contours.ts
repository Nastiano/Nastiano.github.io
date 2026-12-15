import { createNoise3D, type Noise3D } from './noise.ts'

/**
 * Topographic contour lines for the page background: a slowly changing noise "terrain", a hill
 * that follows the pointer, and ripples where a finger taps. Lines are traced with marching
 * squares and drawn on a canvas at the screen's pixel density.
 */

/** Height samples on a regular grid, row-major, (cols + 1) × (rows + 1) values. */
export interface ContourGrid {
  cols: number
  rows: number
  cell: number
  values: Float32Array
}

export interface PathSink {
  moveTo(x: number, y: number): void
  lineTo(x: number, y: number): void
}

export interface Hill {
  x: number
  y: number
  /** 0 = flat, 1 = full height. */
  strength: number
  /** Standard deviation of the hill, in CSS pixels. */
  radius: number
}

export interface Ripple {
  x: number
  y: number
  /** Seconds since the tap. */
  age: number
}

export interface FieldState {
  /** Seconds since the animation started. */
  time: number
  /** Vertical offset of the terrain (parallax), in CSS pixels. */
  offsetY: number
  hill: Hill
  ripples: readonly Ripple[]
}

/** Spacing between contour levels, in field units; every fifth level is an index contour. */
export const LEVEL_STEP = 0.15
export const INDEX_EVERY = 5
/** Ripple ring speed (px/s), height, width (px) and decay (s). */
export const RIPPLE = { speed: 300, height: 0.55, width: 36, decay: 1.1, life: 3 }

/** Terrain scales: broad hills, plus finer detail. */
const BROAD = 1 / 560
const FINE = 1 / 240

function segment(sink: PathSink, ax: number, ay: number, bx: number, by: number): void {
  sink.moveTo(ax, ay)
  sink.lineTo(bx, by)
}

export function createGrid(width: number, height: number, cell: number): ContourGrid {
  // One extra cell on each axis so lines always reach the right and bottom edges.
  const cols = Math.ceil(width / cell) + 1
  const rows = Math.ceil(height / cell) + 1
  return { cols, rows, cell, values: new Float32Array((cols + 1) * (rows + 1)) }
}

/** Fills the grid with terrain heights for the given moment. */
export function sampleField(grid: ContourGrid, noise: Noise3D, state: FieldState): void {
  const { cols, rows, cell, values } = grid
  const stride = cols + 1
  const z1 = state.time * 0.05
  const z2 = state.time * 0.08 + 17.3
  const drift = state.time * 4
  const { hill, ripples } = state
  const hillFalloff = 1 / (2 * hill.radius * hill.radius)
  const ringFalloff = 1 / (2 * RIPPLE.width * RIPPLE.width)

  for (let r = 0; r <= rows; r++) {
    const y = r * cell
    const fy = y + state.offsetY
    for (let c = 0; c <= cols; c++) {
      const x = c * cell
      const fx = x + drift
      let v = noise(fx * BROAD, fy * BROAD, z1) + 0.42 * noise(fx * FINE + 31.7, fy * FINE - 11.3, z2)
      if (hill.strength > 0.001) {
        const dx = x - hill.x
        const dy = y - hill.y
        v += hill.strength * Math.exp(-(dx * dx + dy * dy) * hillFalloff)
      }
      for (const ripple of ripples) {
        const dx = x - ripple.x
        const dy = y - ripple.y
        const fromRing = Math.sqrt(dx * dx + dy * dy) - ripple.age * RIPPLE.speed
        v += RIPPLE.height * Math.exp(-ripple.age / RIPPLE.decay) * Math.exp(-fromRing * fromRing * ringFalloff)
      }
      values[r * stride + c] = v
    }
  }
}

/**
 * Marching squares for every level base + k·step that crosses the grid. Crossings are placed by
 * linear interpolation, so lines stay smooth at any cell size; ambiguous saddle cells are resolved
 * with the cell's mean. `sinkFor(k)` chooses the path for level k (null skips the level).
 * Returns the number of segments written.
 */
export function traceContours(
  grid: ContourGrid,
  base: number,
  step: number,
  sinkFor: (k: number) => PathSink | null,
): number {
  const { cols, rows, cell, values } = grid
  const stride = cols + 1
  let segments = 0

  for (let r = 0; r < rows; r++) {
    const y0 = r * cell
    const y1 = y0 + cell
    for (let c = 0; c < cols; c++) {
      const i = r * stride + c
      const tl = values[i]
      const tr = values[i + 1]
      const br = values[i + stride + 1]
      const bl = values[i + stride]
      const low = Math.min(tl, tr, br, bl)
      const high = Math.max(tl, tr, br, bl)
      const first = Math.ceil((low - base) / step)
      const last = Math.floor((high - base) / step)
      if (first > last) continue
      const x0 = c * cell
      const x1 = x0 + cell

      for (let k = first; k <= last; k++) {
        const level = base + k * step
        const index = (tl > level ? 8 : 0) | (tr > level ? 4 : 0) | (br > level ? 2 : 0) | (bl > level ? 1 : 0)
        if (index === 0 || index === 15) continue
        const sink = sinkFor(k)
        if (!sink) continue

        // Crossing points on the four edges. Uncrossed edges may divide by zero; they are never used.
        const topX = x0 + (cell * (level - tl)) / (tr - tl)
        const rightY = y0 + (cell * (level - tr)) / (br - tr)
        const bottomX = x0 + (cell * (level - bl)) / (br - bl)
        const leftY = y0 + (cell * (level - tl)) / (bl - tl)

        switch (index) {
          case 1:
          case 14:
            segment(sink, x0, leftY, bottomX, y1)
            break
          case 2:
          case 13:
            segment(sink, bottomX, y1, x1, rightY)
            break
          case 3:
          case 12:
            segment(sink, x0, leftY, x1, rightY)
            break
          case 4:
          case 11:
            segment(sink, topX, y0, x1, rightY)
            break
          case 6:
          case 9:
            segment(sink, topX, y0, bottomX, y1)
            break
          case 7:
          case 8:
            segment(sink, topX, y0, x0, leftY)
            break
          case 5: // top-right and bottom-left high: the mean decides which pair is joined
          case 10: {
            const centreHigh = (tl + tr + br + bl) / 4 > level
            if ((index === 5) === centreHigh) {
              segment(sink, topX, y0, x0, leftY)
              segment(sink, bottomX, y1, x1, rightY)
            } else {
              segment(sink, topX, y0, x1, rightY)
              segment(sink, x0, leftY, bottomX, y1)
            }
            segments++
            break
          }
        }
        segments++
      }
    }
  }
  return segments
}

export interface ContourColours {
  /** Ordinary lines. */
  line: string
  /** Every fifth level, slightly heavier, as on survey maps. */
  index: string
  /** Lines near the pointer. */
  highlight: string
}

/** Owns the grid and draws one frame at a time onto a canvas. */
export class ContourRenderer {
  private readonly noise: Noise3D
  private grid: ContourGrid = createGrid(0, 0, 16)
  private width = 0
  private height = 0
  private dpr = 1
  private readonly context: CanvasRenderingContext2D

  constructor(context: CanvasRenderingContext2D, seed = 7) {
    this.context = context
    this.noise = createNoise3D(seed)
  }

  /** Sizes the canvas in device pixels; lines are drawn in CSS pixels. */
  resize(width: number, height: number, dpr: number, cell: number): void {
    const canvas = this.context.canvas
    this.width = width
    this.height = height
    this.dpr = dpr
    canvas.width = Math.round(width * dpr)
    canvas.height = Math.round(height * dpr)
    this.grid = createGrid(width, height, cell)
  }

  draw(state: FieldState, colours: ContourColours): void {
    const { context: ctx, grid } = this
    sampleField(grid, this.noise, state)
    const { hill } = state
    const sink = new BandedSink(hill.strength > 0.02 ? hill : null)
    traceContours(grid, 0, LEVEL_STEP, (k) => (k % INDEX_EVERY === 0 ? sink.index : sink.ordinary))

    // One device pixel for ordinary lines, a little more for index lines, at any density.
    // Solid strokes only: gradients and clipping are slow on software-rendered canvases.
    const hairline = 1 / this.dpr
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0)
    ctx.clearRect(0, 0, this.width, this.height)
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.lineWidth = Math.max(hairline, 0.6)
    ctx.strokeStyle = colours.line
    ctx.stroke(sink.ordinary.path)
    ctx.lineWidth = Math.max(hairline * 2, 1)
    ctx.strokeStyle = colours.index
    ctx.stroke(sink.index.path)
    // Near the pointer the terrain is drawn in signal blue, in three bands that fade with distance.
    ctx.strokeStyle = colours.highlight
    sink.bands.forEach((band, i) => {
      ctx.globalAlpha = Math.min(1, hill.strength) * BAND_ALPHA[i]
      ctx.stroke(band)
    })
    ctx.globalAlpha = 1
  }
}

/** Band edges (in hill radii) and their opacity, nearest first. */
const BAND_REACH = [0.8, 1.6, 2.4]
const BAND_ALPHA = [1, 0.55, 0.22]

/**
 * Routes each segment to its level's path, or, near the pointer, to a highlight band chosen by the
 * distance of the segment's midpoint.
 */
class BandedSink {
  readonly bands = BAND_REACH.map(() => new Path2D())
  readonly ordinary: PathSink & { path: Path2D }
  readonly index: PathSink & { path: Path2D }
  private x = 0
  private y = 0

  constructor(hill: Hill | null) {
    const route = (path: Path2D): PathSink & { path: Path2D } => ({
      path,
      moveTo: (x, y) => {
        this.x = x
        this.y = y
      },
      lineTo: (x, y) => {
        let target = path
        if (hill) {
          const reach = Math.hypot((this.x + x) / 2 - hill.x, (this.y + y) / 2 - hill.y) / hill.radius
          const band = BAND_REACH.findIndex((edge) => reach < edge)
          if (band >= 0) target = this.bands[band]
        }
        target.moveTo(this.x, this.y)
        target.lineTo(x, y)
      },
    })
    this.ordinary = route(new Path2D())
    this.index = route(new Path2D())
  }
}
