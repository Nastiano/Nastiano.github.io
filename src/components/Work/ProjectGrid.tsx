import { useMemo, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { countByFilter, filterProjects, projects, type Filter } from '../../data/projects.ts'
import { useI18n } from '../../i18n/context.ts'
import { cx, usePrefersReducedMotion } from '../../lib/hooks.ts'
import { SpecOverlay } from '../../spec/SpecOverlay.tsx'
import { desktopSpans, tabletSpans } from './layout.ts'
import { ProjectCard } from './ProjectCard.tsx'
import { ProjectFilter } from './ProjectFilter.tsx'
import styles from './Work.module.css'

export function ProjectGrid() {
  const { m } = useI18n()
  const reduced = usePrefersReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const [filter, setFilter] = useState<Filter>('all')
  const counts = useMemo(() => countByFilter(projects), [])
  const visible = filterProjects(projects, filter)
  const lg = desktopSpans(visible.length)
  const md = tabletSpans(visible.length)

  // Cards glide to their new positions with the View Transitions API where it exists.
  const changeFilter = (next: Filter) => {
    if (next === filter) return
    if (reduced || typeof document.startViewTransition !== 'function') {
      setFilter(next)
      return
    }
    document.startViewTransition(() => {
      flushSync(() => setFilter(next))
    })
  }

  return (
    <section ref={sectionRef} id="work" className={styles.work} aria-labelledby="work-title">
      <div className="container">
        <div className={styles.head}>
          <h2 id="work-title" className={styles.title}>
            {m.work.title}
          </h2>
          <p className={styles.subtitle}>{m.work.subtitle}</p>
        </div>
        <div className={styles.toolbar}>
          <ProjectFilter value={filter} counts={counts} onChange={changeFilter} />
          <p className={styles.showing} aria-live="polite">
            {m.work.showing(visible.length, projects.length)}
          </p>
        </div>
        <ul className={cx('grid', styles.list)}>
          {visible.map((project, index) => (
            <ProjectCard key={project.slug} project={project} spanDesktop={lg[index]} spanTablet={md[index]} />
          ))}
        </ul>
      </div>
      <SpecOverlay target={sectionRef} name="<ProjectGrid />" detail={`${visible.length} items  12-col rhythm`} inside />
    </section>
  )
}
