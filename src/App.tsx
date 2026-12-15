import { useEffect, useState } from 'react'
import { Backdrop } from './components/Backdrop/Backdrop.tsx'
import { I18nProvider } from './i18n/I18nProvider.tsx'
import { BrandBoard } from './pages/BrandBoard.tsx'
import { Home } from './pages/Home.tsx'
import { SpecProvider } from './spec/SpecProvider.tsx'
import { ThemeProvider } from './theme/ThemeProvider.tsx'

type Route = 'home' | 'brand'

const readRoute = (): Route => (window.location.hash.startsWith('#/brand') ? 'brand' : 'home')

/** Two views for the CP1 prototype; React Router arrives with the case studies in CP2. */
function useHashRoute(): Route {
  const [route, setRoute] = useState<Route>(readRoute)
  useEffect(() => {
    let current = readRoute()
    const onChange = () => {
      const next = readRoute()
      if (next === current) return
      current = next
      setRoute(next)
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}

export function App() {
  const route = useHashRoute()

  return (
    <ThemeProvider>
      <I18nProvider>
        <SpecProvider>
          <Backdrop />
          <div id="top">{route === 'brand' ? <BrandBoard /> : <Home />}</div>
        </SpecProvider>
      </I18nProvider>
    </ThemeProvider>
  )
}
