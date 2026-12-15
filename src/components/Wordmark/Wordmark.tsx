import { site } from '../../config/site.ts'
import { cx } from '../../lib/hooks.ts'
import styles from './Wordmark.module.css'

/** A selected frame: the outline and four handles of an object selected in a design tool. */
export function FrameMark({ className }: { className?: string }) {
  return (
    <svg className={cx(styles.frameMark, className)} viewBox="0 0 12 12" aria-hidden="true" focusable="false">
      <rect x="1.5" y="1.5" width="9" height="9" fill="none" stroke="currentColor" strokeWidth="1" />
      <rect x="0" y="0" width="3" height="3" fill="currentColor" />
      <rect x="9" y="0" width="3" height="3" fill="currentColor" />
      <rect x="0" y="9" width="3" height="3" fill="currentColor" />
      <rect x="9" y="9" width="3" height="3" fill="currentColor" />
    </svg>
  )
}

interface WordmarkProps {
  registered?: boolean
  className?: string
}

export function Wordmark({ registered = site.registeredMark, className }: WordmarkProps) {
  return (
    <span className={cx(styles.wordmark, className)}>
      {site.owner}
      {registered ? <span className={styles.registered}>®</span> : <FrameMark className={styles.trailing} />}
    </span>
  )
}

/** Monogram used for the favicon: built from rectangles so it stays crisp at 16px. */
export function Monogram({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <svg className={cx(styles.monogram, className)} width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect className={styles.monogramBg} width="32" height="32" />
      <rect className={styles.monogramFg} x="7" y="8" width="4" height="16" />
      <rect className={styles.monogramFg} x="14" y="8" width="4" height="16" />
      <rect className={styles.monogramFg} x="21" y="8" width="4" height="16" />
      <rect className={styles.monogramFg} x="18" y="14.5" width="3" height="3" />
      <rect className={styles.monogramHandle} x="2" y="2" width="3" height="3" />
      <rect className={styles.monogramHandle} x="27" y="2" width="3" height="3" />
      <rect className={styles.monogramHandle} x="2" y="27" width="3" height="3" />
      <rect className={styles.monogramHandle} x="27" y="27" width="3" height="3" />
    </svg>
  )
}
