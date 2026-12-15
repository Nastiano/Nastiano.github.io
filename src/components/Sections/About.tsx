import { useRef } from 'react'
import { site } from '../../config/site.ts'
import { useI18n } from '../../i18n/context.ts'
import { cx } from '../../lib/hooks.ts'
import { SpecOverlay } from '../../spec/SpecOverlay.tsx'
import styles from './Sections.module.css'

export function About() {
  const { m } = useI18n()
  const ref = useRef<HTMLElement>(null)
  const { about } = m
  const { education } = site
  const pending = <span className={styles.pending}>{about.education.pending}</span>

  return (
    <section ref={ref} id="about" className={styles.section} aria-labelledby="about-title">
      <div className="container">
        <div className={styles.head}>
          <h2 id="about-title" className={styles.title}>
            {about.title}
          </h2>
        </div>
        <div className={cx('grid', styles.aboutGrid)}>
          <div className={styles.story}>
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <aside className={styles.education} aria-labelledby="education-title">
            <h3 id="education-title" className={styles.educationTitle}>
              {about.education.title}
            </h3>
            <dl className={styles.rows}>
              <div>
                <dt>{about.education.degree}</dt>
                <dd>
                  {about.education.degreeName}
                  {about.education.degreeNote && (
                    <span className={styles.degreeNote}>{about.education.degreeNote}</span>
                  )}
                </dd>
              </div>
              <div>
                <dt>{about.education.status}</dt>
                <dd>{about.education.graduated}</dd>
              </div>
              <div>
                <dt>{about.education.institution}</dt>
                <dd>{education.institution ?? pending}</dd>
              </div>
              <div>
                <dt>{about.education.year}</dt>
                <dd>{education.year ?? pending}</dd>
              </div>
            </dl>
          </aside>
          <div className={styles.focus}>
            <h3 className={styles.focusTitle}>{about.focusTitle}</h3>
            <dl>
              {about.focus.map((item) => (
                <div key={item.term} className={styles.focusItem}>
                  <dt>{item.term}</dt>
                  <dd>{item.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
      <SpecOverlay target={ref} name="<About />" inside />
    </section>
  )
}
