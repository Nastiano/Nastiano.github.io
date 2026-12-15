import { useRef } from 'react'
import { useI18n } from '../../i18n/context.ts'
import { SpecOverlay } from '../../spec/SpecOverlay.tsx'
import styles from './Sections.module.css'

/** The steps are a real sequence, so they are numbered; the track fills as the section scrolls by. */
export function Process() {
  const { m } = useI18n()
  const ref = useRef<HTMLElement>(null)
  return (
    <section ref={ref} id="process" className={styles.section} aria-labelledby="process-title">
      <div className="container">
        <div className={styles.head}>
          <h2 id="process-title" className={styles.title}>
            {m.process.title}
          </h2>
        </div>
        <div className={styles.steps}>
          <span className={styles.track} aria-hidden="true" />
          <ol className={styles.stepList}>
            {m.process.steps.map((step, index) => (
            <li key={step.name} className={styles.step}>
              <span className={styles.stepNumber} aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className={styles.stepName}>{step.name}</span>
              <span className={styles.stepDetail}>{step.detail}</span>
            </li>
            ))}
          </ol>
        </div>
      </div>
      <SpecOverlay target={ref} name="<Process />" detail="scroll-driven track" inside />
    </section>
  )
}
