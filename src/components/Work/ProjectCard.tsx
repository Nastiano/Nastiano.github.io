import { useRef, type CSSProperties } from 'react'
import type { Project } from '../../data/projects.ts'
import { useI18n } from '../../i18n/context.ts'
import { SpecOverlay } from '../../spec/SpecOverlay.tsx'
import { Wireframe } from '../Wireframe/Wireframe.tsx'
import { RATIOS } from './layout.ts'
import styles from './Work.module.css'

interface ProjectCardProps {
  project: Project
  spanDesktop: number
  spanTablet: number
}

export function ProjectCard({ project, spanDesktop, spanTablet }: ProjectCardProps) {
  const { m } = useI18n()
  const copy = m.work.projects[project.slug as keyof typeof m.work.projects]
  const cardRef = useRef<HTMLElement>(null)
  const titleId = `project-${project.slug}`

  const style = {
    '--span-lg': spanDesktop,
    '--span-md': spanTablet,
    '--ratio-lg': RATIOS[spanDesktop],
    '--ratio-md': RATIOS[spanTablet],
    viewTransitionName: `project-${project.slug}`,
  } as CSSProperties

  return (
    <li className={styles.item} style={style}>
      <article ref={cardRef} className={styles.card} aria-labelledby={titleId}>
        <div className={styles.cover}>
          <Wireframe kind={project.wireframe} label={m.work.coverLabel(project.name)} />
          <span className={styles.coverNote}>{m.work.coverNote}</span>
          <span className={styles.selection} aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </span>
        </div>
        <div className={styles.body}>
          <h3 id={titleId} className={styles.name}>
            <span className={styles.number}>{project.number}</span>
            {project.name}
          </h3>
          <p className={styles.category}>{copy.category}</p>
          <p className={styles.summary}>{copy.summary}</p>
          <ul className={styles.stack} aria-label={m.work.stackLabel}>
            {project.stack.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
          <p className={styles.status}>
            <span className={styles.statusMark} aria-hidden="true" />
            <span>{m.work.status[project.status]}</span>
            <span className={styles.pending}>{m.work.pendingLinks}</span>
          </p>
        </div>
        <SpecOverlay
          target={cardRef}
          name="<ProjectCard />"
          detail={`span ${spanDesktop}  ratio ${RATIOS[spanDesktop].replace(/ /g, '')}`}
        />
      </article>
    </li>
  )
}
