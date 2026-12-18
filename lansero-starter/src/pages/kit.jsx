/* Building blocks for every page but the home page. Same type, colour and motion as
   the 3D home page: Clash Display on black, hairlines, one yellow accent. */
import { lazy, Suspense, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from '../studio/site/contact.jsx'
import { markReady } from '../studio/engine/input.js'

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

/* rows of name, meta and text, divided by hairlines; a row with `to` or `href` is a link */
export function Rows({ items }) {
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
            {to ? <Link className="row go" to={to}>{inner}</Link>
              : href ? <a className="row go" href={href} target="_blank" rel="noopener">{inner}</a>
                : <div className="row">{inner}</div>}
          </li>
        )
      })}
    </ul>
  )
}

export function Facts({ items }) {
  return (
    <div className="pg-facts">
      {items.map(([n, d]) => <div key={n}><b>{n}</b><span>{d}</span></div>)}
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

export function Cta({ title = 'Har du ett projekt i tankarna?', text = 'Berätta vad du behöver så får du ett förslag och ett fast pris tillbaka, gratis.' }) {
  return (
    <section className="pg-cta">
      <h2>{title}</h2>
      <div className="pg-cta-r">
        <p>{text}</p>
        <div className="acts">
          <Link className="btn" to="/kontakt">Få ett gratis prisförslag</Link>
          <Link className="link" to="/exempel">Se våra arbeten</Link>
        </div>
      </div>
    </section>
  )
}

export const PROCESS = [
  { title: 'Samtal', text: 'Du berättar om ditt företag och vad sidan ska uppnå. Samtalet är kostnadsfritt och du binder dig inte till något.' },
  { title: 'Prisförslag', text: 'Du får ett fast pris och en tidsplan. Vi sätter igång först när du har sagt ja.' },
  { title: 'Design', text: 'Du ser hur sidan ska se ut innan vi bygger den, och vi jobbar med den tills du är nöjd.' },
  { title: 'Bygge', text: 'Vi bygger sidan för hand, gör den snabb och ser till att den fungerar i mobilen och syns på Google.' },
  { title: 'Lansering', text: 'Sidan går live när du är nöjd. Med hosting och support når du oss sedan dygnet runt, alla dagar.' },
]

export const PRICES = [
  ['4 900 kr', 'Från-pris för en hemsida. Du betalar en gång och sidan är din.'],
  ['499 kr/mån', 'Hosting, domän, SSL och ändringar. Ingen bindningstid.'],
  ['Dygnet runt', 'Du når oss alla dagar när något behöver ändras.'],
]
