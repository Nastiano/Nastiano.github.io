import type { ReactNode } from 'react'
import { Footer } from '../components/Footer/Footer.tsx'
import { FitLines } from '../components/FitLines/FitLines.tsx'
import { Header } from '../components/Header/Header.tsx'
import { DemoButton } from '../components/DemoButton/DemoButton.tsx'
import { ProjectPreview } from '../components/Work/ProjectPreview.tsx'
import { site } from '../config/site.ts'
import { caseStudies } from '../data/case-studies.ts'
import { projects, type DeploymentValue, type ProjectSlug } from '../data/projects.ts'
import { useI18n } from '../i18n/context.ts'
import { cx } from '../lib/hooks.ts'
import { Link } from '../router/Link.tsx'
import { pathFor } from '../router/routes.ts'
import styles from './CaseStudy.module.css'

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className={styles.block}>
      <h3 className={styles.blockTitle}>{title}</h3>
      <div className={styles.blockBody}>{children}</div>
    </div>
  )
}

/** Template sections that are written once the project exists. */
function Pending({ titles, note }: { titles: readonly string[]; note: string }) {
  return (
    <dl className={styles.pending}>
      {titles.map((title) => (
        <div key={title} className={styles.pendingRow}>
          <dt>{title}</dt>
          <dd>{note}</dd>
        </div>
      ))}
    </dl>
  )
}

function Arrow({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg className={styles.arrow} data-direction={direction} viewBox="0 0 12 12" aria-hidden="true" focusable="false">
      <path d="M1 6h10M7 2l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  )
}

export function CaseStudy({ slug }: { slug: ProjectSlug }) {
  const { m, lang } = useI18n()
  const cs = m.caseStudy
  const index = projects.findIndex((project) => project.slug === slug)
  const project = projects[index]
  const copy = m.work.projects[slug]
  const study = caseStudies[lang][slug]
  const previous = projects[(index - 1 + projects.length) % projects.length]
  const next = projects[(index + 1) % projects.length]
  const home = pathFor(lang, { name: 'home' })
  const deployment = (value: DeploymentValue) => (value === 'yes' ? m.work.status.live : cs.deployment.values[value])
  const groups = [
    { id: 'brief', label: cs.groups.brief },
    { id: 'product', label: cs.groups.product },
    { id: 'engineering', label: cs.groups.engineering },
    { id: 'quality', label: cs.groups.quality },
    { id: 'links', label: cs.groups.links },
  ]
  const stack = (items: readonly string[]) => (items.length ? items.join(', ') : cs.deployment.values.na)

  return (
    <>
      <a className="skip-link" href="#content">
        {m.a11y.skip}
      </a>
      <Header />
      <main id="content" tabIndex={-1} className={styles.page}>
        <article className="container" aria-labelledby="case-title">
          <Link to={`${home}#work`} className={cx('link', styles.back)}>
            <Arrow direction="left" />
            {cs.back}
          </Link>

          <header className={styles.head}>
            <FitLines as="h1" id="case-title" text={project.name} wide={[project.name]} reveal="load" />
            <dl className={styles.meta}>
              <div>
                <dt>{cs.project}</dt>
                <dd>{project.number}</dd>
              </div>
              <div>
                <dt>{m.work.stackLabel}</dt>
                <dd>{project.stack.join(', ')}</dd>
              </div>
              <div>
                <dt>{cs.category}</dt>
                <dd>{copy.category}</dd>
              </div>
              <div>
                <dt>{cs.status}</dt>
                <dd>{m.work.status[project.status]}</dd>
              </div>
            </dl>
            <div className={styles.actions}>
              {project.status === 'live' && <DemoButton repo={project.repo} />}
              <a className={cx('link', styles.sourceLink)} href={`https://github.com/${site.githubUser}/${project.repo}`} target="_blank" rel="noopener">
                {m.work.source}
                <span className="sr-only"> {m.work.newTab}</span>
              </a>
              <span className={styles.modeNote}>{m.work.dataMode[project.dataMode]}</span>
            </div>
          </header>

          <figure className={styles.cover}>
            <ProjectPreview slug={project.slug} alt={m.work.coverLabel(project.name)} sizesDesktop={12} />
            <span className={styles.coverNote}>{m.work.coverNote}</span>
          </figure>

          <div className={styles.body}>
            <nav className={styles.toc} aria-label={project.name}>
              <ol>
                {groups.map((group) => (
                  <li key={group.id}>
                    <a href={`#${group.id}`} className="link">
                      {group.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className={styles.sections}>
              <section id="brief" aria-labelledby="group-brief" className={styles.group}>
                <h2 id="group-brief" className={styles.groupTitle}>
                  {cs.groups.brief}
                </h2>
                <Block title={cs.sections.overview}>
                  <p className={styles.lead}>{study.overview}</p>
                </Block>
                <Block title={cs.sections.problem}>
                  <p>{study.problem}</p>
                </Block>
                <Block title={cs.sections.objective}>
                  <p>{study.objective}</p>
                </Block>
                <Block title={cs.sections.users}>
                  <p>{study.users}</p>
                </Block>
              </section>

              <section id="product" aria-labelledby="group-product" className={styles.group}>
                <h2 id="group-product" className={styles.groupTitle}>
                  {cs.groups.product}
                </h2>
                <Block title={cs.sections.features}>
                  <ul className={styles.features}>
                    {study.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </Block>
                <Block title={cs.sections.flow}>
                  <ol className={styles.flow}>
                    {study.flow.map((step, position) => (
                      <li key={step}>
                        <span className={styles.stepNumber}>{String(position + 1).padStart(2, '0')}</span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </Block>
                <Pending titles={[cs.sections.ux, cs.sections.design]} note={cs.pendingBuild} />
              </section>

              <section id="engineering" aria-labelledby="group-engineering" className={styles.group}>
                <h2 id="group-engineering" className={styles.groupTitle}>
                  {cs.groups.engineering}
                </h2>
                <Block title={cs.plannedStack}>
                  <dl className={styles.rows}>
                    <div>
                      <dt>{cs.stackParts.frontend}</dt>
                      <dd>{stack(project.plan.frontend)}</dd>
                    </div>
                    <div>
                      <dt>{cs.stackParts.backend}</dt>
                      <dd>{stack(project.plan.backend)}</dd>
                    </div>
                    <div>
                      <dt>{cs.stackParts.data}</dt>
                      <dd>{stack(project.plan.data)}</dd>
                    </div>
                  </dl>
                </Block>
                <Pending
                  titles={[
                    cs.sections.frontend,
                    cs.sections.backend,
                    cs.sections.database,
                    cs.sections.api,
                    cs.sections.technical,
                    cs.sections.challenges,
                  ]}
                  note={cs.pendingBuild}
                />
              </section>

              <section id="quality" aria-labelledby="group-quality" className={styles.group}>
                <h2 id="group-quality" className={styles.groupTitle}>
                  {cs.groups.quality}
                </h2>
                <Block title={cs.deployment.title}>
                  <dl className={styles.rows}>
                    <div>
                      <dt>{cs.deployment.frontend}</dt>
                      <dd>{deployment(project.deployment.frontend)}</dd>
                    </div>
                    <div>
                      <dt>{cs.deployment.backend}</dt>
                      <dd>{deployment(project.deployment.backend)}</dd>
                    </div>
                    <div>
                      <dt>{cs.deployment.local}</dt>
                      <dd>{deployment(project.deployment.local)}</dd>
                    </div>
                    <div>
                      <dt>{cs.deployment.demoData}</dt>
                      <dd>{deployment(project.deployment.demoData)}</dd>
                    </div>
                    <div>
                      <dt>{cs.deployment.simulated}</dt>
                      <dd>{deployment(project.deployment.simulated)}</dd>
                    </div>
                  </dl>
                </Block>
                <Pending titles={[cs.sections.testing, cs.sections.future]} note={cs.pendingBuild} />
              </section>

              <section id="links" aria-labelledby="group-links" className={styles.group}>
                <h2 id="group-links" className={styles.groupTitle}>
                  {cs.groups.links}
                </h2>
                <dl className={styles.rows}>
                  <div>
                    <dt>{cs.sections.demo}</dt>
                    <dd>
                      {project.status === 'live' ? (
                        <a href={`${site.pagesOrigin}/${project.repo}/`} target="_blank" rel="noopener">
                          {site.pagesOrigin.replace('https://', '')}/{project.repo}/
                          <span className="sr-only"> {m.work.newTab}</span>
                        </a>
                      ) : (
                        <>
                          {site.pagesOrigin.replace('https://', '')}/{project.repo}/
                          <span className={styles.note}>{cs.pendingLink}</span>
                        </>
                      )}
                      <span className={styles.note}>{m.work.dataMode[project.dataMode]}</span>
                    </dd>
                  </div>
                  <div>
                    <dt>{cs.sections.repo}</dt>
                    <dd>
                      <a href={`https://github.com/${site.githubUser}/${project.repo}`} target="_blank" rel="noopener">
                        github.com/{site.githubUser}/{project.repo}
                        <span className="sr-only"> {m.work.newTab}</span>
                      </a>
                    </dd>
                  </div>
                </dl>
              </section>
            </div>
          </div>

          <nav className={styles.pager} aria-label={cs.groups.links}>
            <Link to={pathFor(lang, { name: 'work', slug: previous.slug })} className={styles.pagerLink}>
              <span className={styles.pagerLabel}>
                <Arrow direction="left" />
                {cs.previous}
              </span>
              <span className={styles.pagerName}>{previous.name}</span>
            </Link>
            <Link
              to={pathFor(lang, { name: 'work', slug: next.slug })}
              className={cx(styles.pagerLink, styles.pagerNext)}
            >
              <span className={styles.pagerLabel}>
                {cs.next}
                <Arrow direction="right" />
              </span>
              <span className={styles.pagerName}>{next.name}</span>
            </Link>
          </nav>
        </article>
      </main>
      <Footer />
    </>
  )
}
