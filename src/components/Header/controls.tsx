import { Fragment, useEffect, useState } from 'react'
import { site } from '../../config/site.ts'
import { useI18n } from '../../i18n/context.ts'
import { LANGS } from '../../i18n/index.ts'
import { cx } from '../../lib/hooks.ts'
import { formatClock, msToNextMinute, utcOffsetLabel } from '../../lib/time.ts'
import { useSpec } from '../../spec/context.ts'
import { useTheme } from '../../theme/context.ts'
import { FrameMark } from '../Wordmark/Wordmark.tsx'
import styles from './controls.module.css'

export function LanguageSelector({ className }: { className?: string }) {
  const { lang, setLang, m } = useI18n()
  return (
    <fieldset className={cx(styles.lang, className)}>
      <legend className="sr-only">{m.a11y.language}</legend>
      {LANGS.map((code, index) => (
        <Fragment key={code}>
          {index > 0 && (
            <span aria-hidden="true" className={styles.slash}>
              /
            </span>
          )}
          <button
            type="button"
            className={styles.langButton}
            aria-pressed={lang === code}
            onClick={() => setLang(code)}
          >
            <span aria-hidden="true">{code.toUpperCase()}</span>
            <span className="sr-only" lang={code}>
              {m.a11y.languageNames[code]}
            </span>
          </button>
        </Fragment>
      ))}
    </fieldset>
  )
}

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggle } = useTheme()
  const { m } = useI18n()
  return (
    <button
      type="button"
      className={cx(styles.iconButton, className)}
      onClick={toggle}
      aria-label={theme === 'dark' ? m.a11y.themeToLight : m.a11y.themeToDark}
    >
      <svg className={styles.themeIcon} data-theme-icon={theme} viewBox="0 0 20 20" aria-hidden="true" focusable="false">
        <circle cx="10" cy="10" r="7.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 2.5a7.5 7.5 0 0 1 0 15z" fill="currentColor" />
      </svg>
    </button>
  )
}

export function InspectToggle({ className, showLabel = true }: { className?: string; showLabel?: boolean }) {
  const { enabled, toggle } = useSpec()
  const { m } = useI18n()
  return (
    <button
      type="button"
      className={cx(styles.inspect, className)}
      aria-pressed={enabled}
      aria-keyshortcuts="i"
      title={m.inspect.hint}
      onClick={toggle}
    >
      <FrameMark className={styles.inspectIcon} />
      <span className={showLabel ? undefined : 'sr-only'}>{m.inspect.label}</span>
    </button>
  )
}

function useMinuteClock(): Date {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    let interval = 0
    const timeout = window.setTimeout(() => {
      setNow(new Date())
      interval = window.setInterval(() => setNow(new Date()), 60_000)
    }, msToNextMinute(Date.now()))
    return () => {
      window.clearTimeout(timeout)
      window.clearInterval(interval)
    }
  }, [])
  return now
}

export function LocalTime({ className }: { className?: string }) {
  const { m } = useI18n()
  const now = useMinuteClock()
  const time = formatClock(now, site.timeZone, m.locale)
  return (
    <span className={cx(styles.time, className)}>
      <span className="sr-only">{m.a11y.localTime}:</span>
      <span aria-hidden="true">{site.country}</span>
      <time dateTime={now.toISOString()}>{time}</time>
      <span className={styles.offset}>{utcOffsetLabel(now, site.timeZone)}</span>
    </span>
  )
}

export function Availability({ className }: { className?: string }) {
  const { m } = useI18n()
  if (!site.availability.open) return null
  return (
    <span className={cx(styles.availability, className)}>
      <span className={styles.dot} aria-hidden="true" />
      {m.status.open}
    </span>
  )
}
