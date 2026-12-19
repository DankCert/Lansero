import React from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import App from './App.jsx'
import { PageTransition } from './studio/site/Transition.jsx'

export { ROUTES, NOT_FOUND } from './routes'
export { SITE_URL } from './siteConfig'

export function render(url) {
  return renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <App />
        <PageTransition />
      </StaticRouter>
    </React.StrictMode>,
  )
}
