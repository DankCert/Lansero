import { useLocation } from 'react-router-dom'
import { langOf, pathIn, otherLang } from './paths'

// the language of the page being shown, read from its address
export function useLang() {
  const { pathname } = useLocation()
  const lang = langOf(pathname)
  return { lang, sv: lang === 'sv', to: (svPath) => pathIn(lang, svPath), other: otherLang(pathname), pathname }
}
