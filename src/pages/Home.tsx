import { BackToTop } from '../components/BackToTop/BackToTop.tsx'
import { Contact } from '../components/Contact/Contact.tsx'
import { Footer } from '../components/Footer/Footer.tsx'
import { Header } from '../components/Header/Header.tsx'
import { Hero } from '../components/Hero/Hero.tsx'
import { Marquee } from '../components/Marquee/Marquee.tsx'
import { About } from '../components/Sections/About.tsx'
import { Beyond } from '../components/Sections/Beyond.tsx'
import { Process } from '../components/Sections/Process.tsx'
import { Toolkit } from '../components/Sections/Toolkit.tsx'
import { ProjectGrid } from '../components/Work/ProjectGrid.tsx'
import { useI18n } from '../i18n/context.ts'

export function Home() {
  const { m } = useI18n()
  return (
    <>
      <a className="skip-link" href="#content">
        {m.a11y.skip}
      </a>
      <Header />
      <main id="content" tabIndex={-1}>
        <Hero />
        <Marquee />
        <ProjectGrid />
        <About />
        <Toolkit />
        <Process />
        <Beyond />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
