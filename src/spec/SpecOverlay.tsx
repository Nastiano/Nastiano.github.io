import type { RefObject } from 'react'
import { cx, useElementSize } from '../lib/hooks.ts'
import { useSpec } from './context.ts'
import styles from './spec.module.css'

interface SpecOverlayProps {
  /** Element being annotated. It must be positioned (relative/absolute/sticky). */
  target: RefObject<HTMLElement | null>
  name: string
  detail?: string
  /** Put the name tag inside the box, for elements touching the top of the viewport. */
  inside?: boolean
}

/** Outline, corner handles and live size readout for one component, shown only in Inspect mode. */
export function SpecOverlay({ target, name, detail, inside = false }: SpecOverlayProps) {
  const { enabled } = useSpec()
  const { width, height } = useElementSize(target, enabled)
  if (!enabled) return null
  return (
    <span className={cx(styles.box, inside && styles.inside)} aria-hidden="true">
      <span className={styles.name}>{name}</span>
      <span className={styles.metrics}>
        {Math.round(width)}×{Math.round(height)}
        {detail ? `  ${detail}` : ''}
      </span>
      <span className={cx(styles.handle, styles.tl)} />
      <span className={cx(styles.handle, styles.tr)} />
      <span className={cx(styles.handle, styles.bl)} />
      <span className={cx(styles.handle, styles.br)} />
    </span>
  )
}
