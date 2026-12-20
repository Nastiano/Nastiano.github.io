/**
 * Original reference illustrations for the 3D workflow (not renders of portfolio work).
 * They use the site's ink colour so they follow the light and dark themes.
 */
const MESH_FACES: Array<[string, number]> = [
  ['43.5,38.3 44.6,78.2 78.3,56.9', 0.41],
  ['43.5,38.3 78.3,56.9 76.5,26.5', 0.46],
  ['43.5,38.3 76.5,26.5 41.7,29.0', 0.5],
  ['43.5,38.3 41.7,29.0 22.0,60.9', 0.47],
  ['43.5,38.3 22.0,60.9 44.6,78.2', 0.41],
  ['76.5,26.5 78.3,56.9 98.0,59.1', 0.17],
  ['78.3,56.9 44.6,78.2 78.3,91.0', 0.08],
  ['44.6,78.2 22.0,60.9 43.5,93.5', 0.09],
  ['78.3,91.0 98.0,59.1 78.3,56.9', 0.06],
  ['43.5,93.5 78.3,91.0 44.6,78.2', 0.06],
]

export function MeshArt() {
  return (
    <svg viewBox="0 0 120 120" className="beyond-art" aria-hidden="true" focusable="false">
      <g fill="var(--ink)" stroke="var(--ink)" strokeWidth="0.8" strokeLinejoin="round">
        {MESH_FACES.map(([points, opacity]) => (
          <polygon key={points} points={points} fillOpacity={opacity} />
        ))}
      </g>
      <g fill="var(--ink)">
        {MESH_FACES.slice(0, 5).map(([points]) => {
          const [x, y] = points.split(' ')[0].split(',')
          return <circle key={points} cx={x} cy={y} r="1.6" />
        })}
      </g>
    </svg>
  )
}

/** Cross-shaped cube net with a checker, the classic UV layout. */
const NET_CELLS: Array<[number, number]> = [
  [1, 0],
  [0, 1],
  [1, 1],
  [2, 1],
  [3, 1],
  [1, 2],
]

export function UvArt() {
  const size = 22
  const x0 = 16
  const y0 = 27
  return (
    <svg viewBox="0 0 120 120" className="beyond-art" aria-hidden="true" focusable="false">
      <g stroke="var(--ink)" strokeWidth="0.8">
        {NET_CELLS.map(([col, row]) =>
          [0, 1, 2, 3].map((k) => {
            const sx = x0 + col * size + (k % 2) * (size / 2)
            const sy = y0 + row * size + Math.floor(k / 2) * (size / 2)
            const dark = (k + col + row) % 2 === 0
            return (
              <rect
                key={`${col}-${row}-${k}`}
                x={sx}
                y={sy}
                width={size / 2}
                height={size / 2}
                fill="var(--ink)"
                fillOpacity={dark ? 0.22 : 0.05}
                strokeOpacity="0.55"
              />
            )
          }),
        )}
      </g>
      <g fill="none" stroke="var(--signal)" strokeWidth="1.4" strokeLinejoin="round">
        {NET_CELLS.map(([col, row]) => (
          <rect key={`${col}-${row}`} x={x0 + col * size} y={y0 + row * size} width={size} height={size} />
        ))}
      </g>
    </svg>
  )
}

export function PbrArt() {
  return (
    <svg viewBox="0 0 120 120" className="beyond-art" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="beyond-pbr" cx="36%" cy="32%" r="75%">
          <stop offset="0" stopColor="var(--ink)" stopOpacity="0.04" />
          <stop offset="0.45" stopColor="var(--ink)" stopOpacity="0.32" />
          <stop offset="1" stopColor="var(--ink)" stopOpacity="0.88" />
        </radialGradient>
      </defs>
      <ellipse cx="60" cy="98" rx="26" ry="5" fill="var(--ink)" fillOpacity="0.14" />
      <circle cx="60" cy="56" r="36" fill="url(#beyond-pbr)" stroke="var(--ink)" strokeOpacity="0.5" strokeWidth="0.8" />
      <ellipse cx="46" cy="40" rx="8" ry="5" transform="rotate(-35 46 40)" fill="var(--paper)" fillOpacity="0.7" />
    </svg>
  )
}
