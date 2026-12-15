import { useMemo, useRef, type ReactNode } from 'react'
import type { WireframeKind } from '../../data/projects.ts'
import { snapStrokeWidth, snapToDevice } from '../../lib/hairline.ts'
import { cx, useDevicePixelRatio, useElementSize, useNearViewport } from '../../lib/hooks.ts'
import { drawWireframe, type Shape, type Tone } from './draw.ts'
import styles from './Wireframe.module.css'

const fillClass = (tone?: Tone) => (tone ? styles[`fill-${tone}`] : styles.noFill)
const strokeClass = (tone?: Tone) => (tone ? styles[`stroke-${tone}`] : undefined)

function renderShape(shape: Shape, key: number, dpr: number, stroke: number): ReactNode {
  switch (shape.type) {
    case 'rect': {
      const width = shape.stroke ? stroke : 0
      const x1 = snapToDevice(shape.x, dpr, width)
      const y1 = snapToDevice(shape.y, dpr, width)
      const x2 = snapToDevice(shape.x + shape.w, dpr, width)
      const y2 = snapToDevice(shape.y + shape.h, dpr, width)
      return (
        <rect
          key={key}
          x={x1}
          y={y1}
          width={Math.max(0, x2 - x1)}
          height={Math.max(0, y2 - y1)}
          className={cx(fillClass(shape.fill), strokeClass(shape.stroke))}
          strokeWidth={shape.stroke ? stroke : undefined}
          shapeRendering="crispEdges"
        />
      )
    }
    case 'line':
      return (
        <line
          key={key}
          x1={snapToDevice(shape.x1, dpr, stroke)}
          y1={snapToDevice(shape.y1, dpr, stroke)}
          x2={snapToDevice(shape.x2, dpr, stroke)}
          y2={snapToDevice(shape.y2, dpr, stroke)}
          className={strokeClass(shape.stroke)}
          strokeWidth={stroke}
          shapeRendering="crispEdges"
        />
      )
    case 'circle':
      return (
        <circle
          key={key}
          cx={shape.cx}
          cy={shape.cy}
          r={shape.r}
          className={cx(fillClass(shape.fill), strokeClass(shape.stroke))}
          strokeWidth={shape.stroke ? stroke : undefined}
        />
      )
    case 'path': {
      const points = shape.points.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' ')
      const props = {
        points,
        className: cx(fillClass(shape.fill), strokeClass(shape.stroke)),
        strokeWidth: shape.stroke ? Math.max(stroke * 1.5, 1) : undefined,
        strokeLinejoin: 'round' as const,
        strokeLinecap: 'round' as const,
      }
      return shape.closed ? <polygon key={key} {...props} /> : <polyline key={key} {...props} />
    }
  }
}

/**
 * Schematic of a product's main screen, drawn at the cover's measured size in CSS pixels and
 * snapped to the device-pixel grid, so it stays sharp at 2×, 2.625×, 3× or 4.5×.
 * Drawn only once the cover nears the viewport, so off-screen covers cost nothing on load.
 */
export function Wireframe({ kind, label }: { kind: WireframeKind; label: string }) {
  const ref = useRef<HTMLElement>(null)
  const near = useNearViewport(ref)
  const { width, height } = useElementSize(ref, near)
  const dpr = useDevicePixelRatio()
  const w = Math.round(width)
  const h = Math.round(height)
  const shapes = useMemo(() => drawWireframe(kind, w, h), [kind, w, h])
  // About three quarters of a CSS pixel, rounded to whole device pixels.
  const stroke = snapStrokeWidth(0.75, dpr)

  return (
    <figure ref={ref} className={styles.wireframe}>
      <figcaption className="sr-only">{label}</figcaption>
      {w > 0 && h > 0 && (
        <svg className={styles.svg} viewBox={`0 0 ${w} ${h}`} width={w} height={h} aria-hidden="true" focusable="false">
          {shapes.map((shape, index) => renderShape(shape, index, dpr, stroke))}
        </svg>
      )}
    </figure>
  )
}
