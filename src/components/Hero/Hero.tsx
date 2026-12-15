import { useEffect, useRef, useState } from 'react'
import { useI18n } from '../../i18n/context.ts'
import type { FitResult } from '../../lib/fit.ts'
import { cx, usePrefersReducedMotion } from '../../lib/hooks.ts'
import { useSpec } from '../../spec/context.ts'
import { SpecOverlay } from '../../spec/SpecOverlay.tsx'
import { FitLines } from '../FitLines/FitLines.tsx'
import styles from './Hero.module.css'

interface Measure {
  fit: FitResult
  width: number
}

function Redlines({ fit, width, active }: Measure & { active: boolean }) {
  const stretches = fit.lines.map((line) => line.stretch)
  const low = Math.min(...stretches)
  const high = Math.max(...stretches)
  const range = low === high ? low.toFixed(1) : `${low.toFixed(1)}–${high.toFixed(1)}`
  return (
    <span className={styles.redlines} data-active={active} aria-hidden="true">
      <span className={styles.dimension}>
        <span className={styles.dimensionLabel}>{Math.round(width)}</span>
      </span>
      <span className={cx(styles.handle, styles.tl)} />
      <span className={cx(styles.handle, styles.tr)} />
      <span className={cx(styles.handle, styles.bl)} />
      <span className={cx(styles.handle, styles.br)} />
      <span className={styles.readout}>{`Archivo 800  ${Math.round(fit.size)}px  wdth ${range}`}</span>
    </span>
  )
}

type Intro = 'waiting' | 'measuring' | 'done'

export function Hero() {
  const { m } = useI18n()
  const { enabled: inspecting } = useSpec()
  const reduced = usePrefersReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const [measure, setMeasure] = useState<Measure | null>(null)
  const [revealed, setRevealed] = useState(false)
  const [intro, setIntro] = useState<Intro>('waiting')

  // The one orchestrated moment: once the lines have risen, the headline is measured, then the marks fade.
  useEffect(() => {
    if (!revealed || reduced) return
    const show = window.setTimeout(() => setIntro('measuring'), 750)
    const hide = window.setTimeout(() => setIntro('done'), 2700)
    return () => {
      window.clearTimeout(show)
      window.clearTimeout(hide)
    }
  }, [revealed, reduced])

  const redlinesActive = inspecting || (!reduced && intro === 'measuring')

  return (
    <section ref={sectionRef} className={styles.hero} aria-labelledby="hero-title">
      <div className={cx('container', styles.inner)}>
        <div className={styles.titleFrame}>
          <FitLines
            as="h1"
            id="hero-title"
            className={styles.title}
            text={m.hero.headline}
            wide={m.hero.wide}
            narrow={m.hero.narrow}
            breakpoint={720}
            portraitUntil={1100}
            reveal="load"
            onFit={(fit, width) => setMeasure({ fit, width })}
            onReveal={() => setRevealed(true)}
          >
            {measure && <Redlines fit={measure.fit} width={measure.width} active={redlinesActive} />}
          </FitLines>
        </div>

        <div className={cx('grid', styles.meta)} data-revealed={revealed}>
          <div className={styles.intro}>
            <p className={styles.lead}>{m.hero.intro}</p>
            <p className={styles.secondary}>{m.hero.secondary}</p>
          </div>
          <div className={styles.actions}>
            <a href="#work" className={styles.primary}>
              {m.hero.ctaWork}
            </a>
            <a href="#contact" className={cx(styles.secondaryAction, 'link')}>
              {m.hero.ctaContact}
            </a>
            <a href="#work" className={styles.scroll}>
              <span className={styles.scrollLine} aria-hidden="true" />
              {m.hero.scroll}
            </a>
          </div>
          <dl className={styles.facts}>
            {m.hero.facts.map((fact) => (
              <div key={fact.term} className={styles.fact}>
                <dt>{fact.term}</dt>
                <dd>{fact.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <SpecOverlay target={sectionRef} name="<Hero />" detail="row-gap clamp(48px, 9vh, 128px)" inside />
    </section>
  )
}
