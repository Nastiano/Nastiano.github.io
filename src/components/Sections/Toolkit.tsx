import { useRef } from 'react'
import { useI18n } from '../../i18n/context.ts'
import { SpecOverlay } from '../../spec/SpecOverlay.tsx'
import styles from './Sections.module.css'

export function Toolkit() {
  const { m } = useI18n()
  const ref = useRef<HTMLElement>(null)
  return (
    <section ref={ref} id="toolkit" className={styles.section} aria-labelledby="toolkit-title">
      <div className="container">
        <div className={styles.head}>
          <h2 id="toolkit-title" className={styles.title}>
            {m.toolkit.title}
          </h2>
          <p className={styles.intro}>{m.toolkit.intro}</p>
        </div>
        <div className={styles.toolGroups}>
          {m.toolkit.groups.map((group) => (
            <div key={group.name} className={styles.toolGroup}>
              <h3>{group.name}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <SpecOverlay target={ref} name="<Toolkit />" inside />
    </section>
  )
}
