/* The site's chrome outside the 3D home page: the menu bar, the full-screen menu on
   phones and the footer. The home page draws its own bar but shares the menu. */
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { input } from '../engine/input.js'
import { MAIL, TEL, TEL_HREF, DISCORD, Icon } from './contact.jsx'

export const PAGES = {
  sv: [
    ['/', 'Hem'], ['/webbdesign', 'Webbdesign'], ['/logotyper', 'Logotyper'], ['/tjanster', 'Tjänster'],
    ['/pris', 'Pris'], ['/exempel', 'Arbeten'], ['/om-oss', 'Om oss'], ['/kontakt', 'Kontakt'],
  ],
  en: [
    ['/', 'Home'], ['/webbdesign', 'Web design'], ['/logotyper', 'Logos'], ['/tjanster', 'Services'],
    ['/pris', 'Prices'], ['/exempel', 'Work'], ['/om-oss', 'About'], ['/kontakt', 'Contact'],
  ],
}
const LEGAL = [['/villkor', 'Allmänna villkor'], ['/integritetspolicy', 'Integritetspolicy']]

/* the menu button and the full-screen menu it opens (phones and small screens) */
export function Menu({ lang = 'sv' }) {
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const { pathname } = useLocation()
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
          <Link className="brand" to="/" onClick={() => setOpen(false)}>Lansero</Link>
          <button className="menu-btn" onClick={() => setOpen(false)} aria-label={sv ? 'Stäng menyn' : 'Close menu'}><Icon n="x" /></button>
        </div>
        <nav aria-label={sv ? 'Sidor' : 'Pages'}>
          {PAGES[lang].map(([to, label], i) => (
            <Link key={to} to={to} style={{ '--i': i }} onClick={() => setOpen(false)}
              aria-current={pathname === to ? 'page' : undefined}>{label}</Link>
          ))}
        </nav>
        <div className="menu-foot">
          <a href={`mailto:${MAIL}`}>{MAIL}</a>
          <a href={TEL_HREF}>{TEL}</a>
          <a href={DISCORD} target="_blank" rel="noopener">Discord</a>
        </div>
      </div>, document.body)}
    </>
  )
}

/* the bar on every page but the home page */
export function SiteNav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])
  return (
    <header className={'nav site' + (scrolled ? ' scrolled' : '')}>
      <Link className="brand" to="/">Lansero</Link>
      <nav className="links" aria-label="Huvudmeny">
        {PAGES.sv.slice(1, 7).map(([to, label]) => <NavLink key={to} to={to}>{label}</NavLink>)}
      </nav>
      <div className="r">
        <Link className="btn sm" to="/kontakt">Starta ett projekt</Link>
        <Menu />
      </div>
    </header>
  )
}

/* the footer of every page but the home page */
export function SiteFooter() {
  return (
    <footer className="site-foot">
      <div className="sf-top">
        <div className="sf-call">
          <p className="label">Kontakt</p>
          <a className="mail" href={`mailto:${MAIL}`}>{MAIL}</a>
          <div className="sf-chan">
            <a className="link" href={TEL_HREF}>{TEL}</a>
            <a className="link dc" href={DISCORD} target="_blank" rel="noopener"><Icon n="discord" />Discord</a>
          </div>
        </div>
        <nav className="sf-nav" aria-label="Sidfot">
          <div>{PAGES.sv.slice(0, 4).map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}</div>
          <div>{PAGES.sv.slice(4).map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}</div>
          <div>{LEGAL.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}</div>
        </nav>
      </div>
      <p className="sf-word" aria-hidden="true">Lansero</p>
      <div className="foot">
        <span>© {new Date().getFullYear()} Lansero</span>
        <span>Designstudio för webbdesign, hemsidor och logotyper</span>
      </div>
    </footer>
  )
}

/* links to every page, for the end of the home page */
export function FootLinks({ lang = 'sv' }) {
  return (
    <nav className="foot-links" aria-label={lang === 'sv' ? 'Sidor' : 'Pages'}>
      {PAGES[lang].slice(1).map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}
      {LEGAL.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}
    </nav>
  )
}
