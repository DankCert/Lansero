/* The site's chrome outside the 3D home page: the menu bar, the full-screen menu on
   phones and the footer. The home page draws its own bar but shares the menu. */
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { input } from '../engine/input.js'
import { useLang } from '../../i18n.js'
import { pathIn, langOf } from '../../paths.js'
import { MAIL, TEL, TEL_HREF, DISCORD, Icon } from './contact.jsx'

// every page, as [Swedish path, Swedish name, English name]
const NAV = [
  ['/', 'Hem', 'Home'], ['/webbdesign', 'Webbdesign', 'Web design'], ['/logotyper', 'Logotyper', 'Logos'],
  ['/tjanster', 'Tjänster', 'Services'], ['/pris', 'Pris', 'Pricing'], ['/exempel', 'Arbeten', 'Work'],
  ['/om-oss', 'Om oss', 'About'], ['/kontakt', 'Kontakt', 'Contact'],
]
const LEGAL = [['/villkor', 'Allmänna villkor', 'Terms'], ['/integritetspolicy', 'Integritetspolicy', 'Privacy']]
const inLang = (list, lang) => list.map(([p, sv, en]) => [pathIn(lang, p), lang === 'en' ? en : sv])
export const pagesIn = (lang) => inLang(NAV, lang)
const DEMOS = { '/exempel/gyllene-kupan': 'Gyllene Kupan', '/exempel/nordsax': 'Nordsax' }
// a page's short name, for the page change
export function pageName(path) {
  const lang = langOf(path)
  for (const [p, sv, en] of [...NAV, ...LEGAL]) if (pathIn(lang, p) === path) return lang === 'en' ? en : sv
  return DEMOS[path] || 'Lansero'
}

/* SV / EN: the same page in the other language */
export function LangSwitch({ className = 'lang', replace = false, keepScroll = false }) {
  const { lang, other } = useLang()
  return (
    <Link className={className} to={other} replace={replace} state={keepScroll ? { keepScroll: true } : undefined}
      hrefLang={lang === 'sv' ? 'en' : 'sv'} aria-label={lang === 'sv' ? 'In English' : 'På svenska'}>
      <span className={lang === 'sv' ? 'on' : ''}>SV</span> / <span className={lang === 'en' ? 'on' : ''}>EN</span>
    </Link>
  )
}

/* the menu button and the full-screen menu it opens (phones and small screens) */
export function Menu() {
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const { lang, to, other, pathname } = useLang()
  useEffect(() => { setMounted(true) }, [])
  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    if (!open) return
    input.lenis?.stop()
    document.documentElement.classList.add('menu-open')
    const key = e => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', key)
    return () => { removeEventListener('keydown', key); input.lenis?.start(); document.documentElement.classList.remove('menu-open') }
  }, [open])
  const sv = lang === 'sv'
  return (
    <>
      <button className="menu-btn" onClick={() => setOpen(o => !o)} aria-expanded={open} aria-controls="menu"
        aria-label={open ? (sv ? 'Stäng menyn' : 'Close menu') : (sv ? 'Öppna menyn' : 'Open menu')}>
        <Icon n={open ? 'x' : 'menu'} />
      </button>
      {mounted && createPortal(
      <div id="menu" className={'menu' + (open ? ' open' : '')} data-lenis-prevent inert={!open}
        role="dialog" aria-modal="true" aria-label={sv ? 'Meny' : 'Menu'}>
        <div className="menu-top">
          <Link className="brand" to={to('/')} onClick={() => setOpen(false)}>Lansero</Link>
          <button className="menu-btn" onClick={() => setOpen(false)} aria-label={sv ? 'Stäng menyn' : 'Close menu'}><Icon n="x" /></button>
        </div>
        <nav aria-label={sv ? 'Sidor' : 'Pages'}>
          {pagesIn(lang).map(([path, label], i) => (
            <Link key={path} to={path} style={{ '--i': i }} onClick={() => setOpen(false)}
              aria-current={pathname === path ? 'page' : undefined}>{label}</Link>
          ))}
        </nav>
        <div className="menu-foot">
          <a href={`mailto:${MAIL}`}>{MAIL}</a>
          <a href={TEL_HREF}>{TEL}</a>
          <a href={DISCORD} target="_blank" rel="noopener">Discord</a>
          <Link to={other} hrefLang={sv ? 'en' : 'sv'} onClick={() => setOpen(false)}>{sv ? 'In English' : 'På svenska'}</Link>
        </div>
      </div>, document.body)}
    </>
  )
}

/* the bar on every page but the home page */
export function SiteNav() {
  const { lang, to } = useLang()
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])
  return (
    <header className={'nav site' + (scrolled ? ' scrolled' : '')}>
      <Link className="brand" to={to('/')}>Lansero</Link>
      <nav className="links" aria-label={lang === 'sv' ? 'Huvudmeny' : 'Main menu'}>
        {pagesIn(lang).slice(1, 7).map(([path, label]) => <NavLink key={path} to={path}>{label}</NavLink>)}
      </nav>
      <div className="r">
        <LangSwitch />
        <Link className="btn sm" to={to('/kontakt')}>{lang === 'sv' ? 'Starta ett projekt' : 'Start a project'}</Link>
        <Menu />
      </div>
    </header>
  )
}

/* the footer of every page but the home page */
export function SiteFooter() {
  const { lang } = useLang()
  const sv = lang === 'sv'
  const pages = pagesIn(lang)
  return (
    <footer className="site-foot">
      <div className="sf-top">
        <div className="sf-call">
          <p className="label">{sv ? 'Kontakt' : 'Contact'}</p>
          <a className="mail" href={`mailto:${MAIL}`}>{MAIL}</a>
          <div className="sf-chan">
            <a className="link" href={TEL_HREF}>{TEL}</a>
            <a className="link dc" href={DISCORD} target="_blank" rel="noopener"><Icon n="discord" />Discord</a>
          </div>
        </div>
        <nav className="sf-nav" aria-label={sv ? 'Sidfot' : 'Footer'}>
          <div>{pages.slice(0, 4).map(([path, label]) => <Link key={path} to={path}>{label}</Link>)}</div>
          <div>{pages.slice(4).map(([path, label]) => <Link key={path} to={path}>{label}</Link>)}</div>
          <div>
            {inLang(LEGAL, lang).map(([path, label]) => <Link key={path} to={path}>{label}</Link>)}
            <LangSwitch className="lang sf-lang" />
          </div>
        </nav>
      </div>
      <div className="foot">
        <span>© {new Date().getFullYear()} Lansero</span>
        <span>{sv ? 'Designstudio för webbdesign, hemsidor och logotyper' : 'Design studio for web design, websites and logos'}</span>
      </div>
    </footer>
  )
}

/* links to every page, for the end of the home page */
export function FootLinks() {
  const { lang } = useLang()
  return (
    <nav className="foot-links" aria-label={lang === 'sv' ? 'Sidor' : 'Pages'}>
      {pagesIn(lang).slice(1).map(([path, label]) => <Link key={path} to={path}>{label}</Link>)}
      {inLang(LEGAL, lang).map(([path, label]) => <Link key={path} to={path}>{label}</Link>)}
    </nav>
  )
}
