import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { InspectToggle, LanguageSelector, ThemeToggle } from '../components/Header/controls.tsx'
import { Monogram, Wordmark } from '../components/Wordmark/Wordmark.tsx'
import { useI18n } from '../i18n/context.ts'
import { contrastRatio } from '../lib/contrast.ts'
import { computeHairline } from '../lib/hairline.ts'
import { cx, useDevicePixelRatio } from '../lib/hooks.ts'
import { Link } from '../router/Link.tsx'
import { pathFor } from '../router/routes.ts'
import styles from './BrandBoard.module.css'

const COLOR_TOKENS = ['--paper', '--surface', '--ink', '--graphite', '--rule', '--control', '--signal'] as const
const TEXT_TOKENS = new Set(['--ink', '--graphite', '--signal'])
const TEXT_SCALE = ['--text-xs', '--text-sm', '--text-base', '--text-lg', '--text-xl', '--text-2xl'] as const
const SPACE_SCALE = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] as const
const DEVICES = [
  ['Galaxy S9+', '320 × 658', '4.5×'],
  ['Galaxy S24', '360 × 780', '3×'],
  ['iPhone SE (3rd gen)', '375 × 667', '2×'],
  ['iPhone 17', '402 × 681', '3×'],
  ['Pixel 7', '412 × 839', '2.625×'],
  ['iPhone 17 Pro Max', '440 × 763', '3×'],
  ['iPad Mini', '768 × 1024', '2×'],
  ['iPad Pro 11', '834 × 1194', '2×'],
  ['Laptop', '1440 × 900', '1× / 2×'],
  ['Desktop', '1920 × 1080', '1×'],
] as const

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>{title}</h2>
      <div className={styles.sectionBody}>{children}</div>
    </section>
  )
}

function Palette({ theme, label }: { theme: 'light' | 'dark'; label: string }) {
  const { m } = useI18n()
  const ref = useRef<HTMLDivElement>(null)
  const [values, setValues] = useState<Record<string, string>>({})

  useLayoutEffect(() => {
    const element = ref.current
    if (!element) return
    const style = getComputedStyle(element)
    setValues(Object.fromEntries(COLOR_TOKENS.map((token) => [token, style.getPropertyValue(token).trim()])))
  }, [])

  const paper = values['--paper']
  return (
    <div ref={ref} data-theme={theme} className={styles.palette}>
      <p className={styles.paletteLabel}>{label}</p>
      <ul className={styles.swatches}>
        {COLOR_TOKENS.map((token) => {
          const value = values[token] ?? ''
          let ratio: string | null = null
          if (paper && value && TEXT_TOKENS.has(token)) {
            try {
              ratio = `${contrastRatio(value, paper).toFixed(2)}:1 ${m.brand.onPaper}`
            } catch {
              ratio = null
            }
          }
          return (
            <li key={token} className={styles.swatch}>
              <span className={styles.chip} style={{ background: `var(${token})` }} />
              <code>{token}</code>
              <span className={styles.hex}>{value}</span>
              {ratio && <span className={styles.ratio}>{ratio}</span>}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function TypeRow({ token }: { token: string }) {
  const { m } = useI18n()
  const ref = useRef<HTMLParagraphElement>(null)
  const [size, setSize] = useState('')
  useLayoutEffect(() => {
    if (ref.current) setSize(getComputedStyle(ref.current).fontSize)
  }, [])
  return (
    <div className={styles.typeRow}>
      <code>
        {token} <span className={styles.hex}>{size}</span>
      </code>
      <p ref={ref} style={{ fontSize: `var(${token})` }} className={styles.typeSample}>
        {m.brand.sample}
      </p>
    </div>
  )
}

export function BrandBoard() {
  const { m, lang } = useI18n()
  const dpr = useDevicePixelRatio()
  const hairline = `${computeHairline(dpr)}px`

  return (
    <>
      <a className="skip-link" href="#brand-content">
        {m.a11y.skip}
      </a>
      <header className={styles.top}>
        <div className={cx('container', styles.topBar)}>
          <Link to={pathFor(lang, { name: 'home' })} className={cx('link', styles.back)}>
            {m.brand.back}
          </Link>
          <div className={styles.topControls}>
            <LanguageSelector />
            <InspectToggle />
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main id="brand-content" tabIndex={-1} className={cx('container', styles.page)}>
        <h1 className={styles.title}>{m.brand.title}</h1>
        <p className={styles.intro}>{m.brand.intro}</p>

        <Section title={m.brand.wordmark}>
          <div className={styles.marks}>
            <figure className={styles.markTile}>
              <Wordmark registered className={styles.bigMark} />
              <figcaption>{m.brand.asBriefed}</figcaption>
            </figure>
            <figure className={styles.markTile}>
              <Wordmark registered={false} className={styles.bigMark} />
              <figcaption>{m.brand.alternative}</figcaption>
            </figure>
            <figure className={styles.markTile}>
              <div className={styles.monograms}>
                <Monogram size={96} />
                <Monogram size={32} />
                <Monogram size={16} />
              </div>
              <figcaption>{m.brand.monogram}</figcaption>
            </figure>
          </div>
        </Section>

        <Section title={m.brand.colour}>
          <div className={styles.themes}>
            <Palette theme="light" label={m.brand.light} />
            <Palette theme="dark" label={m.brand.dark} />
          </div>
          <p className={styles.note}>{m.brand.signalRule}</p>
        </Section>

        <Section title={m.brand.type}>
          <div className={styles.specimen} aria-hidden="true">
            {[62, 100, 125].map((stretch) => (
              <p key={stretch} className="display" style={{ fontStretch: `${stretch}%` }}>
                Archivo {stretch}%
              </p>
            ))}
          </div>
          <p className={styles.note}>{m.brand.displayNote}</p>
          <h3 className={styles.subTitle}>{m.brand.textScale}</h3>
          <div className={styles.typeScale}>
            {TEXT_SCALE.map((token) => (
              <TypeRow key={token} token={token} />
            ))}
          </div>
          <pre className={styles.code}>
            <code>{`.line { font-size: 116px; font-variation-settings: "wdth" 84.12; } /* fitted at runtime */`}</code>
          </pre>
          <p className={styles.note}>{m.brand.codeNote}</p>
        </Section>

        <Section title={m.brand.grid}>
          <div className={styles.columnsDemo}>
            {[12, 6, 4].map((count) => (
              <div key={count} className={styles.columnsRow}>
                <span className={styles.columnsLabel}>{m.brand.columns(count)}</span>
                <div className={styles.columnsBar} style={{ gridTemplateColumns: `repeat(${count}, 1fr)` }}>
                  {Array.from({ length: count }, (_, index) => (
                    <span key={index} />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <ul className={styles.spaceScale}>
            {SPACE_SCALE.map((step) => (
              <li key={step}>
                <code>--space-{step}</code>
                <span className={styles.spaceBar} style={{ width: `var(--space-${step})` }} />
              </li>
            ))}
          </ul>
        </Section>

        <Section title={m.brand.motion}>
          <ul className={styles.rules}>
            {m.brand.motionRules.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
          <pre className={styles.code}>
            <code>{`--ease-out: cubic-bezier(0.16, 1, 0.3, 1)\n--dur-fast: 140ms   --dur-base: 240ms\n--dur-slow: 480ms   --dur-reveal: 1000ms`}</code>
          </pre>
        </Section>

        <Section title={m.brand.density}>
          <p className={styles.densityNow}>{m.brand.densityNow(Math.round(dpr * 1000) / 1000, hairline)}</p>
          <p className={styles.note}>{m.brand.densityNote}</p>
          <h3 className={styles.subTitle}>{m.brand.matrix}</h3>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">{m.brand.device}</th>
                <th scope="col">{m.brand.viewport}</th>
                <th scope="col">{m.brand.ratio}</th>
              </tr>
            </thead>
            <tbody>
              {DEVICES.map(([device, viewport, ratio]) => (
                <tr key={device}>
                  <td>{device}</td>
                  <td>{viewport}</td>
                  <td>{ratio}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Section>
      </main>
    </>
  )
}
