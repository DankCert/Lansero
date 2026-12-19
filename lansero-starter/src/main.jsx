import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource/geist/latin-300.css'
import '@fontsource/geist/latin-400.css'
import '@fontsource/geist/latin-500.css'
import '@fontsource/geist-mono/latin-400.css'
import '@fontsource/geist-mono/latin-500.css'
// the demo sites keep the old site's fonts and base styles, scoped to .legacy
import '@fontsource/archivo/latin-600.css'
import '@fontsource/archivo/latin-700.css'
import '@fontsource/archivo/latin-800.css'
import '@fontsource/space-grotesk/latin-400.css'
import '@fontsource/space-grotesk/latin-500.css'
import '@fontsource/space-grotesk/latin-600.css'
import './studio/site/styles.css'
import './pages/pages.css'
import './legacy.css'
import App from './App.jsx'
import { PageTransition } from './studio/site/Transition.jsx'
import { CF_ANALYTICS_TOKEN } from './siteConfig'

if (import.meta.env.PROD && CF_ANALYTICS_TOKEN) {
  const beacon = document.createElement('script')
  beacon.defer = true
  beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js'
  beacon.dataset.cfBeacon = JSON.stringify({ token: CF_ANALYTICS_TOKEN })
  document.head.appendChild(beacon)
}

const app = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
      <PageTransition />
    </BrowserRouter>
  </React.StrictMode>
)

const container = document.getElementById('root')
if (container.firstElementChild) {
  ReactDOM.hydrateRoot(container, app)
} else {
  ReactDOM.createRoot(container).render(app)
}
