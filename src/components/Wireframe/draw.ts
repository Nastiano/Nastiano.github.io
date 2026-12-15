/**
 * Procedural wireframes: each product's main screen drawn as a schematic that adapts to the
 * card's real size. Pure functions returning shapes in CSS px; the renderer snaps them to
 * device pixels. One element per drawing uses the signal tone: the thing that is "selected".
 */
import type { WireframeKind } from '../../data/projects.ts'

export type Tone = 'wire' | 'block' | 'ink' | 'signal' | 'paper'

export type Shape =
  | { type: 'rect'; x: number; y: number; w: number; h: number; fill?: Tone; stroke?: Tone }
  | { type: 'line'; x1: number; y1: number; x2: number; y2: number; stroke: Tone }
  | { type: 'circle'; cx: number; cy: number; r: number; fill?: Tone; stroke?: Tone }
  | { type: 'path'; points: ReadonlyArray<readonly [number, number]>; stroke?: Tone; fill?: Tone; closed?: boolean }

export interface Box {
  x: number
  y: number
  w: number
  h: number
}

type Rand = () => number

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

const rect = (x: number, y: number, w: number, h: number, style: { fill?: Tone; stroke?: Tone } = {}): Shape => ({
  type: 'rect',
  x,
  y,
  w: Math.max(0, w),
  h: Math.max(0, h),
  ...style,
})
const line = (x1: number, y1: number, x2: number, y2: number, stroke: Tone = 'wire'): Shape => ({
  type: 'line',
  x1,
  y1,
  x2,
  y2,
  stroke,
})
const bar = (x: number, y: number, w: number, fill: Tone = 'block', h = 4): Shape => rect(x, y, w, h, { fill })
const circle = (cx: number, cy: number, r: number, style: { fill?: Tone; stroke?: Tone }): Shape => ({
  type: 'circle',
  cx,
  cy,
  r,
  ...style,
})

/** Deterministic pseudo-random numbers (mulberry32), so drawings are stable between renders. */
export function seeded(seed: number): Rand {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** A browser window: frame, toolbar rule and address bar; returns the content box inside it. */
export function windowFrame(width: number, height: number): { shapes: Shape[]; content: Box } {
  const pad = Math.round(clamp(Math.min(width, height) * 0.08, 14, 44))
  const x = pad
  const y = pad
  const w = width - pad * 2
  const h = height - pad * 2
  const toolbar = Math.round(clamp(h * 0.075, 16, 28))
  const gap = Math.round(clamp(Math.min(w, h) * 0.045, 8, 20))
  return {
    shapes: [
      rect(x, y, w, h, { fill: 'paper', stroke: 'wire' }),
      line(x, y + toolbar, x + w, y + toolbar),
      bar(x + gap, y + toolbar / 2 - 2, Math.min(w * 0.32, 180)),
    ],
    content: { x: x + gap, y: y + toolbar + gap, w: w - gap * 2, h: h - toolbar - gap * 2 },
  }
}

function kanban(c: Box, r: Rand): Shape[] {
  const cols = clamp(Math.floor(c.w / 120), 2, 4)
  const gap = clamp(c.w * 0.03, 8, 14)
  const colW = (c.w - gap * (cols - 1)) / cols
  const shapes: Shape[] = []
  let dragged: Shape[] = []
  for (let i = 0; i < cols; i++) {
    const x = c.x + i * (colW + gap)
    shapes.push(bar(x, c.y, colW * 0.42, 'ink', 5), bar(x + colW - 12, c.y, 12, 'block', 5))
    let y = c.y + 16
    for (let j = 0; j < 12; j++) {
      const h = Math.round(30 + r() * 20)
      if (y + h > c.y + c.h) break
      shapes.push(rect(x, y, colW, h, { fill: 'paper', stroke: 'wire' }), bar(x + 8, y + 8, (colW - 16) * (0.5 + r() * 0.4)))
      if (h > 36) shapes.push(bar(x + 8, y + 17, (colW - 16) * 0.35))
      if (i === 1 && j === 1) {
        const dx = Math.min(18, gap + 6)
        dragged = [
          rect(x + dx, y - 10, colW, h, { fill: 'paper', stroke: 'signal' }),
          bar(x + dx + 8, y - 2, (colW - 16) * 0.6, 'signal'),
          bar(x + dx + 8, y + 7, (colW - 16) * 0.3),
        ]
      }
      y += h + 8
    }
  }
  return [...shapes, ...dragged]
}

function table(c: Box, r: Rand): Shape[] {
  const shapes: Shape[] = []
  const toolH = 16
  const buttonW = Math.min(76, c.w * 0.25)
  shapes.push(
    rect(c.x, c.y, Math.min(c.w * 0.42, 220), toolH, { stroke: 'wire' }),
    bar(c.x + 6, c.y + 6, Math.min(c.w * 0.18, 80)),
    rect(c.x + c.w - buttonW, c.y, buttonW, toolH, { fill: 'ink' }),
  )
  const top = c.y + toolH + 12
  const columns = [0, 0.38, 0.6, 0.8]
  const headerWidths = [0.16, 0.1, 0.1, 0.12]
  columns.forEach((f, i) => shapes.push(bar(c.x + f * c.w, top, headerWidths[i] * c.w, 'ink')))
  shapes.push(line(c.x, top + 12, c.x + c.w, top + 12, 'ink'))
  const rowH = clamp((c.h - toolH - 24) / 12, 20, 30)
  let y = top + 12
  for (let index = 0; y + rowH <= c.y + c.h; index++) {
    const selected = index === 2
    if (selected) shapes.push(rect(c.x, y + 1, c.w, rowH - 2, { stroke: 'signal' }))
    columns.forEach((f, i) => {
      const width = (i === 0 ? 0.24 : 0.06 + r() * 0.08) * c.w
      shapes.push(bar(c.x + f * c.w + (i === 0 ? 6 : 0), y + rowH / 2 - 2, width, selected && i === 2 ? 'signal' : 'block'))
    })
    y += rowH
    shapes.push(line(c.x, y, c.x + c.w, y, 'block'))
  }
  return shapes
}

function pipeline(c: Box, r: Rand): Shape[] {
  const shapes: Shape[] = []
  const kpis = c.w > 260 ? 3 : 2
  const kGap = 10
  const kW = (c.w - kGap * (kpis - 1)) / kpis
  const kH = clamp(c.h * 0.16, 26, 44)
  for (let i = 0; i < kpis; i++) {
    const x = c.x + i * (kW + kGap)
    shapes.push(rect(x, c.y, kW, kH, { stroke: 'wire' }), bar(x + 8, c.y + 8, kW * 0.3), bar(x + 8, c.y + kH - 14, kW * 0.5, 'ink', 6))
  }
  const top = c.y + kH + 14
  const stages = clamp(Math.floor(c.w / 90), 3, 5)
  const gap = 8
  const sw = (c.w - gap * (stages - 1)) / stages
  for (let i = 0; i < stages; i++) {
    const x = c.x + i * (sw + gap)
    shapes.push(bar(x, top, sw * 0.5, 'ink'), line(x, top + 10, x + sw, top + 10))
    let y = top + 18
    const cards = Math.max(1, 4 - i + Math.floor(r() * 2))
    for (let j = 0; j < cards; j++) {
      const h = 34
      if (y + h > c.y + c.h) break
      const selected = i === Math.min(2, stages - 1) && j === 0
      shapes.push(
        rect(x, y, sw, h, { fill: 'paper', stroke: selected ? 'signal' : 'wire' }),
        circle(x + 12, y + h / 2, 6, { fill: selected ? 'signal' : 'block' }),
        bar(x + 24, y + 11, Math.max(0, (sw - 32) * 0.8)),
        bar(x + 24, y + 20, Math.max(0, (sw - 32) * 0.45)),
      )
      y += h + 6
    }
  }
  return shapes
}

function calendar(c: Box, r: Rand): Shape[] {
  const shapes: Shape[] = []
  const side = c.w / c.h > 1.25
  const grid: Box = side ? { x: c.x, y: c.y, w: c.w * 0.58, h: c.h } : { x: c.x, y: c.y, w: c.w, h: c.h * 0.7 }
  shapes.push(
    bar(grid.x, grid.y, grid.w * 0.3, 'ink', 5),
    rect(grid.x + grid.w - 30, grid.y, 12, 6, { stroke: 'wire' }),
    rect(grid.x + grid.w - 12, grid.y, 12, 6, { stroke: 'wire' }),
  )
  const top = grid.y + 16
  const cellW = grid.w / 7
  const cellH = Math.min((grid.h - 16) / 5, cellW)
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 7; col++) {
      const x = grid.x + col * cellW
      const y = top + row * cellH
      shapes.push(rect(x, y, cellW, cellH, { stroke: 'block' }))
      if (row === 2 && col === 3) shapes.push(rect(x + 2, y + 2, cellW - 4, cellH - 4, { fill: 'signal' }))
      else if (r() > 0.62) shapes.push(bar(x + 4, y + cellH - 8, cellW * 0.45, 'block', 3))
    }
  }
  if (side) {
    const x = c.x + c.w * 0.64
    const w = c.w * 0.36
    shapes.push(bar(x, c.y, w * 0.45, 'ink', 5))
    let y = c.y + 16
    for (let i = 0; i < 9 && y + 18 <= c.y + c.h; i++) {
      const selected = i === 1
      shapes.push(
        rect(x, y, w, 18, { stroke: selected ? 'signal' : 'wire', fill: 'paper' }),
        bar(x + 8, y + 7, w * 0.35, selected ? 'signal' : 'block'),
      )
      y += 24
    }
  } else {
    const y = top + 5 * cellH + 12
    const chipW = 58
    const count = Math.max(1, Math.floor((c.w + 8) / (chipW + 8)))
    for (let i = 0; i < count && y + 18 <= c.y + c.h + 4; i++) {
      const x = c.x + i * (chipW + 8)
      const selected = i === 1
      shapes.push(
        rect(x, y, chipW, 18, { stroke: selected ? 'signal' : 'wire', fill: 'paper' }),
        bar(x + 8, y + 7, chipW * 0.5, selected ? 'signal' : 'block'),
      )
    }
  }
  return shapes
}

function finance(c: Box, r: Rand): Shape[] {
  const shapes: Shape[] = []
  const count = c.w > 240 ? 3 : 2
  const gap = 10
  const bw = (c.w - gap * (count - 1)) / count
  const bh = clamp(c.h * 0.2, 28, 52)
  for (let i = 0; i < count; i++) {
    const x = c.x + i * (bw + gap)
    shapes.push(rect(x, c.y, bw, bh, { stroke: 'wire' }), bar(x + 8, c.y + 8, bw * 0.35), bar(x + 8, c.y + bh - 15, bw * 0.55, 'ink', 7))
  }
  const top = c.y + bh + 16
  const chartH = (c.h - bh - 16) * 0.64
  const left = c.x + 18
  const bottom = top + chartH
  for (let i = 0; i <= 3; i++) {
    const y = top + (chartH * i) / 3
    shapes.push(line(left, y, c.x + c.w, y, 'block'), bar(c.x, y - 2, 10, 'block', 3))
  }
  const points = clamp(Math.floor(c.w / 38), 6, 16)
  let value = 0.55
  const coords: Array<[number, number]> = []
  for (let i = 0; i < points; i++) {
    value = clamp(value + (r() - 0.45) * 0.28, 0.12, 0.92)
    coords.push([left + ((c.x + c.w - left) * i) / (points - 1), bottom - value * chartH])
  }
  shapes.push({ type: 'path', points: coords, stroke: 'ink' })
  const [sx, sy] = coords[points - 3]
  shapes.push(line(sx, sy, sx, bottom, 'signal'), circle(sx, sy, 4, { fill: 'signal' }))
  let y = bottom + 14
  for (let i = 0; i < 3 && y + 8 <= c.y + c.h; i++) {
    const fraction = 0.35 + r() * 0.55
    shapes.push(bar(c.x, y, c.w * 0.18, 'block'), rect(c.x + c.w * 0.24, y - 2, c.w * 0.76, 8, { stroke: 'block' }), bar(c.x + c.w * 0.24, y - 2, c.w * 0.76 * fraction, 'ink', 8))
    y += 18
  }
  return shapes
}

function components(c: Box, r: Rand): Shape[] {
  const shapes: Shape[] = []
  const rows: Array<(y: number) => number> = [
    (y) => {
      const w = clamp(c.w * 0.22, 54, 96)
      shapes.push(
        rect(c.x, y, w, 22, { fill: 'ink' }),
        rect(c.x - 4, y - 4, w + 8, 30, { stroke: 'signal' }),
        rect(c.x + w + 14, y, w, 22, { stroke: 'wire' }),
        bar(c.x + w * 2 + 30, y + 9, w * 0.6),
      )
      return 22
    },
    (y) => {
      const w = c.w * 0.56
      shapes.push(bar(c.x, y, 50, 'block', 3), rect(c.x, y + 8, w, 22, { stroke: 'wire' }), bar(c.x + 8, y + 17, w * 0.4))
      if (c.w > 260) {
        const sx = c.x + w + 14
        const sw = c.w - w - 14
        shapes.push(rect(sx, y + 8, sw, 22, { stroke: 'wire' }), bar(sx + 8, y + 17, sw * 0.4), {
          type: 'path',
          points: [
            [sx + sw - 16, y + 16],
            [sx + sw - 12, y + 21],
            [sx + sw - 8, y + 16],
          ],
          stroke: 'ink',
        })
      }
      return 30
    },
    (y) => {
      shapes.push(rect(c.x, y, 30, 16, { stroke: 'wire' }), rect(c.x + 16, y + 2, 12, 12, { fill: 'ink' }))
      shapes.push(rect(c.x + 44, y, 30, 16, { stroke: 'wire' }), rect(c.x + 46, y + 2, 12, 12, { fill: 'block' }))
      for (let i = 0; i < 3; i++) {
        const x = c.x + 92 + i * 22
        if (x + 14 > c.x + c.w) break
        shapes.push(rect(x, y + 1, 14, 14, { stroke: 'wire', fill: i < 2 ? 'ink' : undefined }))
      }
      for (let i = 0; i < 2; i++) {
        const x = c.x + 170 + i * 22
        if (x + 14 > c.x + c.w) break
        shapes.push(circle(x + 7, y + 8, 7, { stroke: 'wire' }))
        if (i === 0) shapes.push(circle(x + 7, y + 8, 3.5, { fill: 'ink' }))
      }
      return 16
    },
    (y) => {
      const tabs = 3
      const w = Math.min(70, c.w / 4)
      for (let i = 0; i < tabs; i++) shapes.push(bar(c.x + i * (w + 10), y, w * (0.5 + r() * 0.3), i === 0 ? 'ink' : 'block'))
      shapes.push(line(c.x, y + 12, c.x + c.w, y + 12, 'block'), rect(c.x, y + 11, w * 0.7, 2, { fill: 'signal' }))
      return 12
    },
    (y) => {
      const h = 40
      shapes.push(rect(c.x, y, c.w, h, { stroke: 'wire' }), rect(c.x, y, 3, h, { fill: 'ink' }), bar(c.x + 14, y + 12, c.w * 0.4, 'ink'), bar(c.x + 14, y + 22, c.w * 0.6))
      return h
    },
    (y) => {
      const h = 48
      const cols = 3
      const w = (c.w - 20) / cols
      for (let i = 0; i < cols; i++) shapes.push(rect(c.x + i * (w + 10), y, w, h, { stroke: 'wire' }), bar(c.x + i * (w + 10) + 8, y + 10, w * 0.5, 'ink'), bar(c.x + i * (w + 10) + 8, y + 20, w * 0.7))
      return h
    },
  ]
  let y = c.y + 4
  for (const row of rows) {
    if (y + 30 > c.y + c.h) break
    y += row(y) + clamp(c.h * 0.07, 14, 28)
  }
  return shapes
}

function catalog(c: Box, r: Rand): Shape[] {
  const shapes: Shape[] = [
    bar(c.x, c.y + 2, 46, 'ink', 6),
    rect(c.x + c.w - 18, c.y, 18, 12, { stroke: 'wire' }),
    circle(c.x + c.w - 2, c.y, 4, { fill: 'ink' }),
  ]
  for (let i = 0; i < 3 && c.w > 220; i++) shapes.push(bar(c.x + c.w * 0.3 + i * 52, c.y + 4, 36))
  const top = c.y + 26
  const cols = clamp(Math.floor(c.w / 100), 2, 5)
  const gap = 10
  const tileW = (c.w - gap * (cols - 1)) / cols
  const imageH = tileW * 1.15
  let y = top
  for (let row = 0; y + imageH * 0.6 <= c.y + c.h; row++) {
    for (let col = 0; col < cols; col++) {
      const x = c.x + col * (tileW + gap)
      const selected = row === 0 && col === 1
      const visibleH = Math.min(imageH, c.y + c.h - y)
      shapes.push(rect(x, y, tileW, visibleH, { fill: 'block' }))
      if (selected) shapes.push(rect(x, y, tileW, visibleH, { stroke: 'signal' }), rect(x + tileW - 16, y + 6, 10, 10, { fill: 'signal' }))
      if (y + imageH + 22 <= c.y + c.h) shapes.push(bar(x, y + imageH + 8, tileW * (0.5 + r() * 0.3), 'ink'), bar(x, y + imageH + 16, tileW * 0.3))
    }
    y += imageH + 32
  }
  return shapes
}

function tickets(c: Box, r: Rand): Shape[] {
  const shapes: Shape[] = []
  const split = c.w > 300
  const listW = split ? c.w * 0.42 : c.w
  const rowH = 28
  let y = c.y
  for (let i = 0; y + rowH <= c.y + c.h; i++) {
    const selected = i === 1
    if (selected) shapes.push(rect(c.x, y, listW, rowH, { stroke: 'signal' }), rect(c.x, y, 3, rowH, { fill: 'signal' }))
    shapes.push(
      rect(c.x + 10, y + 10, 8, 8, { fill: i % 3 === 0 ? 'ink' : 'block' }),
      bar(c.x + 26, y + 8, (listW - 40) * (0.55 + r() * 0.35), selected ? 'ink' : 'block'),
      bar(c.x + 26, y + 17, (listW - 40) * 0.3),
      line(c.x, y + rowH, c.x + listW, y + rowH, 'block'),
    )
    y += rowH
  }
  if (split) {
    const x = c.x + listW + 16
    const w = c.w - listW - 16
    shapes.push(line(x - 8, c.y, x - 8, c.y + c.h, 'block'), bar(x, c.y + 2, w * 0.6, 'ink', 6))
    for (let i = 0; i < 3; i++) shapes.push(rect(x + i * 52, c.y + 16, 44, 12, { stroke: 'wire' }))
    let cy = c.y + 42
    for (let i = 0; i < 4 && cy + 40 <= c.y + c.h - 30; i++) {
      shapes.push(circle(x + 8, cy + 8, 7, { fill: 'block' }), rect(x + 22, cy, w - 22, 34, { stroke: 'wire' }), bar(x + 30, cy + 9, (w - 40) * 0.7), bar(x + 30, cy + 18, (w - 40) * 0.4))
      cy += 44
    }
    const by = c.y + c.h - 24
    shapes.push(rect(x, by, w, 24, { stroke: 'wire' }), rect(x + w - 52, by + 5, 46, 14, { fill: 'ink' }))
  }
  return shapes
}

function request(c: Box, r: Rand): Shape[] {
  const shapes: Shape[] = []
  const sendW = Math.min(56, c.w * 0.2)
  shapes.push(
    rect(c.x, c.y, 42, 20, { fill: 'ink' }),
    rect(c.x + 48, c.y, c.w - 48 - sendW - 6, 20, { stroke: 'wire' }),
    bar(c.x + 56, c.y + 8, (c.w - 48 - sendW) * 0.55),
    rect(c.x + c.w - sendW, c.y, sendW, 20, { fill: 'ink' }),
  )
  const tabsY = c.y + 34
  const tabW = Math.min(56, c.w / 5)
  for (let i = 0; i < 4; i++) shapes.push(bar(c.x + i * (tabW + 12), tabsY, tabW * 0.7, i === 2 ? 'ink' : 'block'))
  shapes.push(line(c.x, tabsY + 12, c.x + c.w, tabsY + 12, 'block'), rect(c.x + 2 * (tabW + 12), tabsY + 11, tabW * 0.7, 2, { fill: 'signal' }))
  const paneY = tabsY + 24
  shapes.push(rect(c.x, paneY, c.w, c.y + c.h - paneY, { stroke: 'wire' }), rect(c.x + 10, paneY + 10, 40, 12, { fill: 'block' }), bar(c.x + 58, paneY + 14, 48))
  const indents = [0, 1, 2, 2, 2, 1, 1, 2, 2, 1, 0]
  let y = paneY + 34
  for (const level of indents) {
    if (y + 6 > c.y + c.h - 8) break
    const x = c.x + 14 + level * 14
    const keyW = 22 + r() * 36
    shapes.push(bar(x, y, keyW, 'ink', 4), bar(x + keyW + 8, y, Math.max(0, Math.min(c.w * 0.4, c.x + c.w - x - keyW - 24) * (0.3 + r() * 0.7)), 'block', 4))
    y += 13
  }
  return shapes
}

function analytics(c: Box, r: Rand): Shape[] {
  const shapes: Shape[] = []
  const count = clamp(Math.floor(c.w / 110), 2, 4)
  const gap = 10
  const kw = (c.w - gap * (count - 1)) / count
  const kh = clamp(c.h * 0.2, 34, 58)
  for (let i = 0; i < count; i++) {
    const x = c.x + i * (kw + gap)
    const spark: Array<[number, number]> = []
    for (let p = 0; p < 7; p++) spark.push([x + kw * 0.55 + (kw * 0.38 * p) / 6, c.y + kh - 10 - r() * (kh * 0.4)])
    shapes.push(rect(x, c.y, kw, kh, { stroke: 'wire' }), bar(x + 8, c.y + 8, kw * 0.32), bar(x + 8, c.y + kh - 16, kw * 0.36, 'ink', 8), { type: 'path', points: spark, stroke: 'ink' })
  }
  const top = c.y + kh + 16
  const chartH = Math.max(40, (c.h - kh - 16) * 0.62)
  const bottom = top + chartH
  const points = clamp(Math.floor(c.w / 30), 8, 24)
  let value = 0.4
  const coords: Array<[number, number]> = []
  for (let i = 0; i < points; i++) {
    value = clamp(value + (r() - 0.42) * 0.22, 0.1, 0.95)
    coords.push([c.x + (c.w * i) / (points - 1), bottom - value * chartH])
  }
  shapes.push(
    { type: 'path', points: [[c.x, bottom], ...coords, [c.x + c.w, bottom]], fill: 'block', closed: true },
    { type: 'path', points: coords, stroke: 'ink' },
    line(c.x, bottom, c.x + c.w, bottom, 'wire'),
  )
  const [sx, sy] = coords[Math.floor(points * 0.7)]
  shapes.push(line(sx, top, sx, bottom, 'signal'), circle(sx, sy, 4, { fill: 'signal' }))
  let y = bottom + 14
  for (let i = 0; i < 4 && y + 14 <= c.y + c.h; i++) {
    shapes.push(bar(c.x, y + 4, c.w * 0.22), bar(c.x + c.w * 0.5, y + 4, c.w * 0.12), bar(c.x + c.w * 0.8, y + 4, c.w * 0.12, 'ink'), line(c.x, y + 14, c.x + c.w, y + 14, 'block'))
    y += 18
  }
  return shapes
}

const DRAW: Record<WireframeKind, (content: Box, rand: Rand) => Shape[]> = {
  kanban,
  table,
  pipeline,
  calendar,
  finance,
  components,
  catalog,
  tickets,
  request,
  analytics,
}

const SEEDS: Record<WireframeKind, number> = {
  kanban: 11,
  table: 23,
  pipeline: 37,
  calendar: 41,
  finance: 53,
  components: 67,
  catalog: 71,
  tickets: 83,
  request: 97,
  analytics: 101,
}

export function drawWireframe(kind: WireframeKind, width: number, height: number): Shape[] {
  if (width < 60 || height < 60) return []
  const { shapes, content } = windowFrame(width, height)
  return [...shapes, ...DRAW[kind](content, seeded(SEEDS[kind]))]
}
