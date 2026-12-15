import styles from './spec.module.css'

/** The 12 / 6 / 4 column grid, drawn over the page while Inspect is on. */
export function GridOverlay() {
  return (
    <div className={styles.gridOverlay} aria-hidden="true">
      <div className={`container ${styles.gridFrame}`}>
        <div className={`grid ${styles.gridColumns}`}>
          {Array.from({ length: 12 }, (_, index) => (
            <span key={index} className={styles.column} />
          ))}
        </div>
      </div>
    </div>
  )
}
