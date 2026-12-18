/* The HTML over the world: menu, hero text, the text of each stop and the contact block.
   Scroll is turned into the camera's place on its trip around the glass: it travels
   between stops and rests at each one. The text of a stop rises word by word as the
   camera arrives and leaves upwards as it goes on, all driven by the scroll. */
import { Fragment, useEffect, useState } from 'react'
import { COPY } from './copy.js'
import { MAIL, TEL, TEL_HREF, DISCORD, WORK_URLS, Icon, ContactSheet } from './contact.jsx'
import { Menu, FootLinks } from './chrome.jsx'
import { Link } from 'react-router-dom'
import { input, ss, startInput } from '../engine/input.js'
import { PANEL_SIDE, STOPS, T, DW, stopAt, scrollToU } from './scroll.js'

const TOTAL = STOPS * (T + DW)
const maxScroll = () => Math.max(document.documentElement.scrollHeight - innerHeight, 1)
const goTo = k => input.lenis?.scrollTo((stopAt(k) / TOTAL) * maxScroll(), { duration: 1.6 + Math.abs(k - input.p) * 0.7 })

// a line of words that rise one by one out of a mask; i0 is where the stagger starts
const Rise = ({ text, i0 = 0 }) => text.split(' ').map((w, j) => (
  <Fragment key={j}><span className="r"><span className="rv" style={{ '--i': i0 + j }}>{w}</span></span>{' '}</Fragment>
))
const Fade = ({ i, as: Tag = 'div', className = '', children, ...rest }) => (
  <Tag className={'fd ' + className} style={{ '--i': i }} {...rest}>{children}</Tag>
)

export function Overlay({ lang, setLang }) {
  const [rot, setRot] = useState(0)
  const [end, setEnd] = useState(false)
  const [sheet, setSheet] = useState(false)
  const t = COPY[lang]
  const openSheet = () => setSheet(true)

  useEffect(() => { const id = setInterval(() => setRot(r => r + 1), 2600); return () => clearInterval(id) }, [])

  useEffect(() => {
    const lenis = startInput()
    const root = document.documentElement.style
    let wasEnd = false
    const update = () => {
      const u = scrollToU((window.scrollY / maxScroll()) * TOTAL)
      input.p = u
      root.setProperty('--hero', (1 - ss(0, 0.22, u)).toFixed(3))
      root.setProperty('--end', ss(4.72, 4.97, u).toFixed(3))
      // each stop's text: in as the camera arrives, out as it leaves, a small drift with the orbit
      document.querySelectorAll('.panel').forEach(p => {
        const k = +p.dataset.k
        const inn = ss(k - 0.34, k - 0.03, u), out = ss(k + 0.06, k + 0.3, u)
        p.style.setProperty('--in', inn.toFixed(3))
        p.style.setProperty('--out', out.toFixed(3))
        p.style.setProperty('--d', Math.max(-1, Math.min(1, u - k)).toFixed(3))
        p.classList.toggle('on', inn > 0.001 && out < 0.999)
        p.classList.toggle('live', inn > 0.9 && out < 0.1)
      })
      const isEnd = u > 4.72
      if (isEnd !== wasEnd) { wasEnd = isEnd; setEnd(isEnd) }
      document.querySelector('.nav')?.classList.toggle('scrolled', window.scrollY > 40)
    }
    lenis.on('scroll', update)
    addEventListener('resize', update)
    update()
    return () => { lenis.off?.('scroll', update); removeEventListener('resize', update) }
  }, [])

  const word = t.rot[rot % t.rot.length]
  const link = (k, label) => (
    <a key={k} href={['#top', '#hemsidor', '#logotyper', '#arbeten', '#om-oss', '#kontakt'][k]} onClick={e => { e.preventDefault(); goTo(k) }}>{label}</a>
  )
  return (
    <div className="overlay">
      <header className="nav">
        <a className="brand" href="#top" onClick={e => { e.preventDefault(); goTo(0) }}>Lansero</a>
        <nav className="links" aria-label={lang === 'sv' ? 'Huvudmeny' : 'Main menu'}>{t.nav.map((n, i) => link(i + 1, n))}</nav>
        <div className="r">
          <button className="lang" onClick={() => setLang(lang === 'sv' ? 'en' : 'sv')} aria-label="Byt språk / Switch language">
            <span className={lang === 'sv' ? 'on' : ''}>SV</span> / <span className={lang === 'en' ? 'on' : ''}>EN</span>
          </button>
          <button className="btn sm" onClick={openSheet}>{t.cta}</button>
          <Menu lang={lang} />
        </div>
      </header>

      <main>
        <section className="hero" id="top">
          <h1 className="sr">{lang === 'sv' ? 'Lansero, designstudio för webbdesign, skräddarsydda hemsidor och logotyper' : 'Lansero, design studio for web design, tailor-made websites and logos'}</h1>
          <div className="hero-bottom">
            <p className="state"><span>{t.s1}</span><span className="rot"><span key={word}>{word}</span></span></p>
            <div className="hero-side">
              <p className="lead">{t.lead}</p>
              <div className="acts">
                <button className="btn" onClick={openSheet}>{t.quote}</button>
                <a className="link" href="#arbeten" onClick={e => { e.preventDefault(); goTo(3) }}>{t.work}</a>
              </div>
            </div>
          </div>
        </section>
        {/* scroll room for the flight; the world is the content */}
        <div className="track" style={{ height: `${TOTAL * 100}vh` }} aria-hidden="true" />
      </main>

      {/* the text of each stop, across the screen from the glass */}
      <section className={'panel ' + PANEL_SIDE[1]} data-k="1" id="hemsidor">
        <Fade i={0} as="p" className="label">{t.web.label}</Fade>
        <h2><Rise text={t.web.h2} i0={1} /></h2>
        <Fade i={7} as="p" className="body">{t.web.p}</Fade>
        <div className="facts">{t.web.facts.map(([n, d], j) => <Fade i={9 + j} key={n}><b>{n}</b><span>{d}</span></Fade>)}</div>
        <Fade i={12} as={Link} className="link more-link" to="/webbdesign">{t.readWeb}</Fade>
      </section>

      <section className={'panel ' + PANEL_SIDE[2]} data-k="2" id="logotyper">
        <Fade i={0} as="p" className="label">{t.logos.label}</Fade>
        <h2><Rise text={t.logos.h2} i0={1} /></h2>
        <Fade i={6} as="p" className="body">{t.logos.p}</Fade>
        <div className="facts">{t.logos.facts.map(([n, d], j) => <Fade i={8 + j} key={n}><b>{n}</b><span>{d}</span></Fade>)}</div>
        <Fade i={11} as={Link} className="link more-link" to="/logotyper">{t.readLogos}</Fade>
      </section>

      <section className={'panel ' + PANEL_SIDE[3]} data-k="3" id="arbeten">
        <Fade i={0} as="p" className="label">{t.work2.label}</Fade>
        <h2><Rise text={t.work2.h2} i0={1} /></h2>
        <div className="works">
          {t.works.map(([name, desc], j) => (
            <Fade i={5 + j * 0.8} key={name} as="a" className="work" href={WORK_URLS[j][0]} target="_blank" rel="noopener">
              <h3>{name}</h3>
              <span className="url">{WORK_URLS[j][1]}<Icon n="arrow" /></span>
              <p>{desc}</p>
            </Fade>
          ))}
        </div>
        <Fade i={10} as={Link} className="link more-link" to="/exempel">{t.allWork}</Fade>
      </section>

      <section className={'panel about ' + PANEL_SIDE[4]} data-k="4" id="om-oss">
        <Fade i={0} as="p" className="label">{t.about.label}</Fade>
        <h2><Rise text={t.about.h2} i0={1} /></h2>
        {t.about.ps.map((p, j) => <Fade i={4 + j} as="p" className={'body' + (j === 1 ? ' more' : '')} key={j}>{p}</Fade>)}
        <Fade i={7} as="p" className="sign"><b>{t.about.name}</b><span>{t.about.role}</span></Fade>
        <Fade i={8} as={Link} className="link more-link" to="/om-oss">{t.readAbout}</Fade>
      </section>

      <section className={'end' + (end ? ' on' : '')} id="kontakt">
        <h2 className="sr">{t.end.label}</h2>
        <div className="end-in">
          <div>
            <p className="label">{t.end.label}</p>
            <p className="lead">{t.end.lead}</p>
          </div>
          <div className="end-r">
            <a className="mail" href={`mailto:${MAIL}`}>{MAIL}</a>
            <div className="acts">
              <button className="btn" onClick={openSheet}>{t.quote}</button>
              <a className="link" href={TEL_HREF}>{TEL}</a>
              <a className="link dc" href={DISCORD} target="_blank" rel="noopener"><Icon n="discord" />{t.form.discord}</a>
            </div>
          </div>
        </div>
        <FootLinks lang={lang} />
        <footer className="foot">
          <span>© {new Date().getFullYear()} Lansero</span>
          <span>{lang === 'sv' ? 'Designstudio för hemsidor, logotyper och grafisk design' : 'Design studio for websites, logos and graphic design'}</span>
        </footer>
      </section>
      <ContactSheet open={sheet} onClose={() => setSheet(false)} t={t} />
    </div>
  )
}
