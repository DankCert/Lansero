// The site in two languages: every Swedish page has an English twin under /en.
// Plain data with no React, so vite.config.js (the sitemap) can read it too.
export const EN_PATH = {
  '/': '/en',
  '/webbdesign': '/en/web-design',
  '/logotyper': '/en/logos',
  '/tjanster': '/en/services',
  '/pris': '/en/pricing',
  '/om-oss': '/en/about',
  '/exempel': '/en/work',
  '/kontakt': '/en/contact',
  '/villkor': '/en/terms',
  '/integritetspolicy': '/en/privacy',
}
export const SV_PATH = Object.fromEntries(Object.entries(EN_PATH).map(([sv, en]) => [en, sv]))

// only a known English page is English; anything else (demos, a missing page) is Swedish
export const langOf = (path) => (SV_PATH[path] ? 'en' : 'sv')

// a Swedish path in the given language; pages without a twin (the demos) keep their path
export const pathIn = (lang, svPath) => (lang === 'en' ? EN_PATH[svPath] ?? svPath : svPath)

// the Swedish and English version of a page, or null if it has only one
export function twinsOf(path) {
  if (SV_PATH[path]) return { sv: SV_PATH[path], en: path }
  if (EN_PATH[path]) return { sv: path, en: EN_PATH[path] }
  return null
}

// where the language switch goes: the same page in the other language, or that language's home
export function otherLang(path) {
  const lang = langOf(path)
  const twins = twinsOf(path)
  return lang === 'en' ? (twins?.sv ?? '/') : (twins?.en ?? '/en')
}
