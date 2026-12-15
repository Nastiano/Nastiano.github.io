import { useRef } from 'react'
import { useI18n } from '../../i18n/context.ts'
import { cx } from '../../lib/hooks.ts'
import { SpecOverlay } from '../../spec/SpecOverlay.tsx'
import styles from './Sections.module.css'

/** Supplementary interests: kept quieter than the software work on purpose. */
export function Beyond() {
  const { m } = useI18n()
  const ref = useRef<HTMLElement>(null)
  const { threeD, learning } = m.beyond
  return (
    <section ref={ref} id="beyond" className={cx(styles.section, styles.beyond)} aria-labelledby="beyond-title">
      <div className="container">
        <div className={styles.beyondPanel}>
          <div className={styles.beyondHead}>
            <h2 id="beyond-title" className={styles.beyondTitle}>
              {m.beyond.title}
            </h2>
            <p className={styles.beyondSubtitle}>{m.beyond.subtitle}</p>
          </div>
          <div className={styles.beyondColumns}>
            <div>
              <h3 className={styles.subTitle}>{threeD.title}</h3>
              <p className={styles.muted}>{threeD.intro}</p>
              <dl className={styles.tools}>
                {threeD.tools.map((tool) => (
                  <div key={tool.name}>
                    <dt>{tool.name}</dt>
                    <dd>{tool.level}</dd>
                  </div>
                ))}
              </dl>
              <ul className={styles.slots}>
                {threeD.slots.map((slot) => (
                  <li key={slot} className={styles.slot}>
                    <strong>{slot}</strong>
                    <span>{threeD.placeholder}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className={styles.subTitle}>{learning.title}</h3>
              <p className={styles.muted}>{learning.intro}</p>
              <dl className={styles.topics}>
                {learning.topics.map((topic) => (
                  <div key={topic.name}>
                    <dt>{topic.name}</dt>
                    <dd>{topic.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
      <SpecOverlay target={ref} name="<Beyond />" inside />
    </section>
  )
}
