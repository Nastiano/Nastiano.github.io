import { useMemo } from 'react'
import { Backdrop } from './components/Backdrop/Backdrop.tsx'
import { I18nProvider } from './i18n/I18nProvider.tsx'
import { BrandBoard } from './pages/BrandBoard.tsx'
import { CaseStudy } from './pages/CaseStudy.tsx'
import { Home } from './pages/Home.tsx'
import { NotFound } from './pages/NotFound.tsx'
import { useRouter } from './router/context.ts'
import { RouterProvider } from './router/RouterProvider.tsx'
import { Head } from './seo/Head.tsx'
import { pageMeta } from './seo/meta.ts'
import { SpecProvider } from './spec/SpecProvider.tsx'
import { ThemeProvider } from './theme/ThemeProvider.tsx'

function Page() {
  const { location } = useRouter()
  const { lang, route } = location
  const meta = useMemo(() => pageMeta(lang, route), [lang, route])
  return (
    <>
      <Head meta={meta} />
      {route.name === 'home' && <Home />}
      {route.name === 'work' && <CaseStudy key={route.slug} slug={route.slug} />}
      {route.name === 'brand' && <BrandBoard />}
      {route.name === 'notFound' && <NotFound />}
    </>
  )
}

/** `url` is set only when prerendering on the server. */
export function App({ url }: { url?: string }) {
  return (
    <RouterProvider url={url}>
      <ThemeProvider>
        <I18nProvider>
          <SpecProvider>
            <Backdrop />
            <div id="top">
              <Page />
            </div>
          </SpecProvider>
        </I18nProvider>
      </ThemeProvider>
    </RouterProvider>
  )
}
