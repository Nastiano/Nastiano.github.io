import { useI18n } from '../../i18n/context.ts'
import { cx } from '../../lib/hooks.ts'
import styles from './Stub.module.css'

/** Placeholder for a section that is built after the visual direction is approved (CP2). */
export function Stub({ id, title }: { id: string; title: string }) {
  const { m } = useI18n()
  return (
    <section id={id} className={styles.stub} aria-labelledby={`${id}-title`}>
      <div className={cx('container', styles.inner)}>
        <h2 id={`${id}-title`} className={styles.title}>
          {title}
        </h2>
        <p className={styles.note}>{m.stubs.note}</p>
      </div>
    </section>
  )
}
