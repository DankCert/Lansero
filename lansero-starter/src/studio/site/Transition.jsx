import { useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { input, MOTION } from '../engine/input.js'
import { twinsOf } from '../../paths.js'
import { pageName } from './chrome.jsx'

/* Moving between pages. A black panel with a thin yellow edge sweeps up over the page while
   the next page's name rises in the middle; the page changes behind it, and the panel carries
   on upward and off the screen to show the new page. Going home, the panel hands straight
   over to the home page's own way in (Loader.jsx), which starts on the same black.
   Browser back and forward, links with a modifier key, new tabs, the language switch and
   links to a place on the same page stay as they were. */

const ENTER = 560, EXIT = 760, HOLD = 160, MAX_WAIT = 1400
const isHome = p => p === '/' || p === '/en'

export function PageTransition() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const root = useRef(null), word = useRef(null)
  const here = useRef(pathname)
  const job = useRef(null)          // { to, path, home, navAt }
  here.current = pathname

  useEffect(() => {
    if (!MOTION) return
    const timers = []
    const go = (to, path) => {
      if (job.current) return
      const home = isHome(path)
      job.current = { to, path, home, navAt: 0 }
      const w = word.current
      w.textContent = ''
      if (!home) [...pageName(path)].forEach((ch, i) => {
        const s = document.createElement('span')
        s.textContent = ch === ' ' ? '\u00a0' : ch
        s.style.setProperty('--i', i)
        w.appendChild(s)
      })
      input.lenis?.stop()
      root.current.className = 'pt in'
      timers.push(setTimeout(() => { job.current.navAt = performance.now(); navigate(to) }, ENTER))
    }
    const onClick = e => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = e.target.closest?.('a[href]')
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return
      const url = new URL(a.href, location.href)
      if (url.origin !== location.origin) return
      const from = here.current, path = url.pathname.replace(/\/+$/, '') || '/'
      if (path === from || /\.[a-z0-9]+$/i.test(path)) return
      const twins = twinsOf(from)
      if (twins && (twins.sv === path || twins.en === path)) return
      e.preventDefault(); e.stopPropagation()
      go(path + url.search + url.hash, path)
    }
    document.addEventListener('click', onClick, true)
    return () => { document.removeEventListener('click', onClick, true); timers.forEach(clearTimeout) }
  }, [navigate])

  // the new page is in: show it
  useEffect(() => {
    const j = job.current
    if (!j || !j.navAt || pathname !== j.path) return
    const el = root.current
    const done = () => { el.className = 'pt'; job.current = null }
    if (j.home) { done(); return }       // the home page's own black way in takes over from here
    let raf = 0, t = 0
    const out = () => {
      el.className = 'pt in out'
      input.lenis?.start()
      t = setTimeout(done, EXIT)
    }
    // wait for two drawn frames of the new page, a short beat for the name, and never too long
    raf = requestAnimationFrame(() => { raf = requestAnimationFrame(() => {
      const wait = Math.max(0, HOLD - (performance.now() - j.navAt))
      t = setTimeout(out, Math.min(wait, MAX_WAIT))
    }) })
    return () => { cancelAnimationFrame(raf); clearTimeout(t); if (job.current === j) { el.className = 'pt'; job.current = null; input.lenis?.start() } }
  }, [pathname])

  return (
    <div className="pt" ref={root} aria-hidden="true">
      <div className="pt-panel"><p className="pt-word" ref={word} /></div>
    </div>
  )
}
