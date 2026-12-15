import { site } from '../../config/site.ts'
import { useI18n } from '../../i18n/context.ts'
import { cx } from '../../lib/hooks.ts'
import styles from './DemoButton.module.css'

/** Opens a project's live demo in a new tab. Shared by the project cards and the case-study pages. */
export function DemoButton({ repo, className }: { repo: string; className?: string }) {
  const { m } = useI18n()
  return (
    <a className={cx(styles.button, className)} href={`${site.pagesOrigin}/${repo}/`} target="_blank" rel="noopener">
      {m.work.demo}
      <span className={styles.arrow} aria-hidden="true">
        ↗
      </span>
      <span className="sr-only"> {m.work.newTab}</span>
    </a>
  )
}
