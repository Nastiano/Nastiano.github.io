import { useRef, type CSSProperties } from 'react'
import type { ProjectEntry } from '../../data/projects.ts'
import { useI18n } from '../../i18n/context.ts'
import { Link } from '../../router/Link.tsx'
import { pathFor } from '../../router/routes.ts'
import { SpecOverlay } from '../../spec/SpecOverlay.tsx'
import { site } from '../../config/site.ts'
import { ProjectPreview } from './ProjectPreview.tsx'
import { RATIOS } from './layout.ts'
import styles from './Work.module.css'

interface ProjectCardProps {
  project: ProjectEntry
  spanDesktop: number
  spanTablet: number
}

export function ProjectCard({ project, spanDesktop, spanTablet }: ProjectCardProps) {
  const { m, lang } = useI18n()
  const copy = m.work.projects[project.slug]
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
          <ProjectPreview slug={project.slug} alt={m.work.coverLabel(project.name)} sizesDesktop={spanDesktop} />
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
            <Link to={pathFor(lang, { name: 'work', slug: project.slug })} className={styles.cardLink}>
              {project.name}
            </Link>
          </h3>
          <p className={styles.category}>{copy.category}</p>
          <p className={styles.summary}>{copy.summary}</p>
          <p className={styles.focus}>{copy.focus}</p>
          <ul className={styles.stack} aria-label={m.work.stackLabel}>
            {project.stack.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
          <p className={styles.status}>
            <span className={styles.statusMark} aria-hidden="true" />
            <span>{m.work.status[project.status]}</span>
            <span className={styles.pending}>{m.work.dataMode[project.dataMode]}</span>
          </p>
          <div className={styles.actions}>
            {project.status === 'live' && (
              <a className={styles.demo} href={`${site.pagesOrigin}/${project.repo}/`} target="_blank" rel="noopener">
                {m.work.demo}
                <span className={styles.arrow} aria-hidden="true">
                  ↗
                </span>
                <span className="sr-only"> {m.work.newTab}</span>
              </a>
            )}
            <a className={styles.source} href={`https://github.com/${site.githubUser}/${project.repo}`} target="_blank" rel="noopener">
              {m.work.source}
              <span className="sr-only"> {m.work.newTab}</span>
            </a>
            <span className={styles.read} aria-hidden="true">
              <span>{m.work.readCase}</span>
            </span>
          </div>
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
