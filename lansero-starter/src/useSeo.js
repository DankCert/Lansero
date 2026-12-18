import { useEffect } from 'react'
import { SITE_URL } from './siteConfig'
import { routeMeta } from './routes'

const LOCALE = { sv: 'sv_SE', en: 'en_GB' }

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setLink(selector, attrs) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement('link')
    document.head.appendChild(el)
  }
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v)
}

export default function useSeo(path) {
  useEffect(() => {
    const { title, description, noindex, lang = 'sv', twins } = routeMeta(path)
    const url = SITE_URL + path
    document.title = title
    document.documentElement.lang = lang
    setMeta('name', 'description', description)
    setMeta('name', 'robots', noindex ? 'noindex' : 'index, follow')
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:locale', LOCALE[lang])
    setLink('link[rel="canonical"]', { rel: 'canonical', href: url })

    // the same page in the other language, for search engines
    document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove())
    if (twins) {
      for (const [hreflang, p] of [['sv', twins.sv], ['en', twins.en], ['x-default', twins.sv]]) {
        setLink(`link[rel="alternate"][hreflang="${hreflang}"]`, { rel: 'alternate', hreflang, href: SITE_URL + p })
      }
    }
  }, [path])
}
