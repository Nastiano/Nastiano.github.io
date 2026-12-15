import { FILTERS, type Filter } from '../../data/projects.ts'
import { useI18n } from '../../i18n/context.ts'
import styles from './Work.module.css'

interface ProjectFilterProps {
  value: Filter
  counts: Record<Filter, number>
  onChange: (filter: Filter) => void
}

export function ProjectFilter({ value, counts, onChange }: ProjectFilterProps) {
  const { m } = useI18n()
  return (
    <fieldset className={styles.filters}>
      <legend className="sr-only">{m.work.filterLabel}</legend>
      {FILTERS.map((filter) => (
        <button
          key={filter}
          type="button"
          className={styles.filter}
          aria-pressed={value === filter}
          onClick={() => onChange(filter)}
        >
          {m.work.filters[filter]}
          <span className={styles.count}>{counts[filter]}</span>
        </button>
      ))}
    </fieldset>
  )
}
