/* Building blocks for every page but the home page. Same type, colour and motion as
   the 3D home page: Clash Display on black, hairlines, one yellow accent. */
import { lazy, Suspense, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from '../studio/site/contact.jsx'
import { markReady } from '../studio/engine/input.js'
import { useLang } from '../i18n'

const PageWorld = lazy(() => import('../studio/PageWorld.jsx'))

// WebGL is checked in the browser only; the prerendered page never draws the world
function useWorld() {
  const [ok, setOk] = useState(false)
  useEffect(() => {
    let gl = null
    try { const c = document.createElement('canvas'); gl = c.getContext('webgl2') || c.getContext('webgl') } catch (e) {}
    if (gl) setOk(true)
    else markReady()
  }, [])
  return ok
}

export function PageHero({ label, title, lead, word, children, short = false }) {
  const world = useWorld()
  return (
    <header className={'pg-hero' + (short ? ' short' : '') + (word ? ' has-world' : '')}>
      {word && world && <Suspense fallback={null}><PageWorld word={word} /></Suspense>}
      <div className="pg-hero-in">
        {label && <p className="label pg-in" style={{ '--i': 0 }}>{label}</p>}
        <h1 className="pg-h1 pg-in" style={{ '--i': 1 }}>{title}</h1>
        {lead && <p className="pg-lead pg-in" style={{ '--i': 2 }}>{lead}</p>}
        {children && <div className="acts pg-in" style={{ '--i': 3 }}>{children}</div>}
      </div>
    </header>
  )
}

/* a section: label and heading on the left, the content on the right */
export function Section({ id, label, title, intro, children, wide = false }) {
  return (
    <section className={'pg-sec' + (wide ? ' wide' : '')} id={id}>
      <div className="pg-sec-head">
        {label && <p className="label">{label}</p>}
        {title && <h2 className="pg-h2">{title}</h2>}
        {intro && <p className="pg-intro">{intro}</p>}
      </div>
      <div className="pg-sec-body">{children}</div>
    </section>
  )
}

/* rows of name, meta and text, divided by hairlines; a row with `to` (a Swedish path,
   shown in the page's language) or `href` is a link */
export function Rows({ items }) {
  const { to: inLang } = useLang()
  return (
    <ul className="rows">
      {items.map(({ title, meta, text, points, to, href }) => {
        const inner = (
          <>
            <h3>{title}</h3>
            {meta && <span className="meta">{meta}{(to || href) && <Icon n="arrow" />}</span>}
            {!meta && (to || href) && <span className="meta"><Icon n="arrow" /></span>}
            {text && <p>{text}</p>}
            {points && <ul className="pts">{points.map(p => <li key={p}>{p}</li>)}</ul>}
          </>
        )
        return (
          <li key={title}>
            {to ? <Link className="row go" to={inLang(to)}>{inner}</Link>
              : href ? <a className="row go" href={href} target="_blank" rel="noopener">{inner}</a>
                : <div className="row">{inner}</div>}
          </li>
        )
      })}
    </ul>
  )
}

// a price like "4 900 kr" or "499 SEK/mo" must not break across lines
const keepTogether = (s) => s.replace(/(\d) (?=\d)/g, '$1\u00a0').replace(/(\d) (?=kr|SEK)/g, '$1\u00a0')

export function Facts({ items }) {
  return (
    <div className="pg-facts">
      {items.map(([n, d]) => <div key={n}><b>{keepTogether(n)}</b><span>{d}</span></div>)}
    </div>
  )
}

/* questions as native disclosure widgets, so every answer is in the page for search */
export function Faq({ items }) {
  return (
    <div className="faq">
      {items.map(([q, a]) => (
        <details key={q}>
          <summary><h3>{q}</h3><span className="pm" aria-hidden="true" /></summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  )
}

const CTA = {
  sv: { title: 'Har du ett projekt i tankarna?', text: 'Berätta vad du behöver så får du ett förslag och ett fast pris tillbaka, gratis.', quote: 'Få ett gratis prisförslag', work: 'Se våra arbeten' },
  en: { title: 'Got a project in mind?', text: 'Tell us what you need and you’ll get a proposal and a fixed price back, free.', quote: 'Get a free quote', work: 'See our work' },
}

export function Cta({ title, text }) {
  const { lang, to } = useLang()
  const c = CTA[lang]
  return (
    <section className="pg-cta">
      <h2>{title ?? c.title}</h2>
      <div className="pg-cta-r">
        <p>{text ?? c.text}</p>
        <div className="acts">
          <Link className="btn" to={to('/kontakt')}>{c.quote}</Link>
          <Link className="link" to={to('/exempel')}>{c.work}</Link>
        </div>
      </div>
    </section>
  )
}

export const PROCESS = {
  sv: [
  { title: 'Samtal', text: 'Du berättar om ditt företag och vad sidan ska uppnå. Samtalet är kostnadsfritt och du binder dig inte till något.' },
  { title: 'Prisförslag', text: 'Du får ett fast pris och en tidsplan. Vi sätter igång först när du har sagt ja.' },
  { title: 'Design', text: 'Du ser hur sidan ska se ut innan vi bygger den, och vi jobbar med den tills du är nöjd.' },
  { title: 'Bygge', text: 'Vi bygger sidan för hand, gör den snabb och ser till att den fungerar i mobilen och syns på Google.' },
  { title: 'Lansering', text: 'Sidan går live när du är nöjd. Med hosting och support når du oss sedan dygnet runt, alla dagar.' },
  ],
  en: [
    { title: 'Call', text: 'You tell us about your business and what the site should achieve. The call is free and you are not committing to anything.' },
    { title: 'Quote', text: 'You get a fixed price and a timeline. We only start once you have said yes.' },
    { title: 'Design', text: 'You see what the site will look like before we build it, and we work on it until you are happy.' },
    { title: 'Build', text: 'We build the site by hand, make it fast and make sure it works on phones and shows up on Google.' },
    { title: 'Launch', text: 'The site goes live when you are happy. With hosting and support you can then reach us around the clock, every day.' },
  ],
}

export const PRICES = {
  sv: [
    ['4 900 kr', 'Från-pris för en hemsida. Du betalar en gång och sidan är din.'],
    ['499 kr/mån', 'Hosting, domän, SSL och ändringar. Ingen bindningstid.'],
    ['Dygnet runt', 'Du når oss alla dagar när något behöver ändras.'],
  ],
  en: [
    ['4 900 SEK', 'Starting price for a website. You pay once and the site is yours.'],
    ['499 SEK/mo', 'Hosting, domain, SSL and changes. No lock-in period.'],
    ['Around the clock', 'You can reach us any day when something needs changing.'],
  ],
}
