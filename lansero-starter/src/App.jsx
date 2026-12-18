import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { SiteNav, SiteFooter } from './studio/site/chrome.jsx'
import { input } from './studio/engine/input.js'
import HomePage from './pages/HomePage'
import WebDesignPage from './pages/WebDesignPage'
import LogosPage from './pages/LogosPage'
import ServicesPage from './pages/ServicesPage'
import PricingPage from './pages/PricingPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import PrivacyPage from './pages/PrivacyPage'
import TermsPage from './pages/TermsPage'
import NotFoundPage from './pages/NotFoundPage'
import ExamplesPage from './pages/ExamplesPage'
import HoneyDemo from './demos/honung/HoneyDemo'
import BarberDemo from './demos/nordsax/BarberDemo'
import { ROUTES } from './routes'
import { EN_PATH, langOf } from './paths'

const PAGES = {
  '/': HomePage,
  '/webbdesign': WebDesignPage,
  '/logotyper': LogosPage,
  '/tjanster': ServicesPage,
  '/pris': PricingPage,
  '/om-oss': AboutPage,
  '/exempel': ExamplesPage,
  '/exempel/gyllene-kupan': HoneyDemo,
  '/exempel/nordsax': BarberDemo,
  '/kontakt': ContactPage,
  '/integritetspolicy': PrivacyPage,
  '/villkor': TermsPage,
}
// the English twins are the same pages; they read their language from the address
for (const [sv, en] of Object.entries(EN_PATH)) PAGES[en] = PAGES[sv]

function ScrollManager() {
  const { pathname, hash, state } = useLocation()

  useEffect(() => {
    if (state?.keepScroll) return // the language switch on the home page keeps your place
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    } else {
      input.lenis?.scrollTo(0, { immediate: true, force: true })
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [pathname, hash])

  return null
}

export default function App() {
  const { pathname } = useLocation()
  const isDemo = ROUTES.some((r) => r.demo && r.path === pathname)
  const isHome = pathname === '/' || pathname === '/en'
  const sv = langOf(pathname) === 'sv'

  if (isDemo) {
    return (
      <div className="legacy">
        <ScrollManager />
        <Routes>
          {ROUTES.filter((r) => r.demo).map(({ path }) => {
            const Page = PAGES[path]
            return <Route key={path} path={path} element={<Page />} />
          })}
        </Routes>
      </div>
    )
  }

  const routes = (
    <Routes>
      {ROUTES.filter((r) => !r.demo).map(({ path }) => {
        const Page = PAGES[path]
        return <Route key={path} path={path} element={<Page />} />
      })}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )

  // the home page brings its own menu, main and footer; every other page shares them
  return (
    <>
      <ScrollManager />
      {isHome ? routes : (
        <>
          <a className="skip" href="#main">{sv ? 'Hoppa till innehållet' : 'Skip to content'}</a>
          <SiteNav />
          <main className="pg" id="main" tabIndex={-1}>{routes}</main>
          <SiteFooter />
        </>
      )}
    </>
  )
}
