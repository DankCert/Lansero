import { Link } from 'react-router-dom'
import useSeo from '../useSeo'
import DemoVideo from '../demos/DemoVideo'
import { Icon } from '../studio/site/contact.jsx'
import { PageHero, Section, Rows, Cta } from './kit'

const DEMOS = [
  { to: '/exempel/gyllene-kupan', name: 'Gyllene Kupan', type: 'Webbutik för en bigård',
    text: 'Varm design kring honungen. Produkter med filter, kundvagn och fri frakt-mätare.', tags: ['E-handel', 'Kundvagn', 'Video'],
    video: '/demos/honung/hero.mp4', poster: '/demos/honung/hero.jpg' },
  { to: '/exempel/nordsax', name: 'Nordsax', type: 'Barbershop',
    text: 'Svart och mässing med prislista, team och en bokning där kunden väljer tjänst, barberare och tid.', tags: ['Onlinebokning', 'Prislista', 'Video'],
    video: '/demos/nordsax/hero.mp4', poster: '/demos/nordsax/hero.jpg' },
]

export default function ExamplesPage() {
  useSeo('/exempel')
  return (
    <>
      <PageHero word="Arbeten" label="Arbeten" title="Utvalda arbeten."
        lead="Hemsidor, appar, spel och logotyper vi har gjort, och demosidor du kan testa på riktigt.">
        <Link className="btn" to="/kontakt">Starta ett projekt</Link>
      </PageHero>
      <Section label="Live" title="Ute på nätet.">
        <Rows items={[
          { title: 'Zenith Esports', meta: 'zenithesports.eu', href: 'https://zenithesports.eu', text: 'Svenskt Call of Duty-lag. Logotyp, 3D och hemsida.' },
          { title: 'RättLön', meta: 'rättalön.se', href: 'https://xn--rttaln-bua2m.se', text: 'Kolla din lönespecifikation, lön, tillägg och avdrag direkt i mobilen.' },
          { title: 'Sniper League', meta: 'sniperleague.se', href: 'https://sniperleague.se', text: 'Prickskyttespel i webbläsaren, 1v1 och FFA.' },
        ]} />
      </Section>
      <Section label="Demosidor" title="Testa dem på riktigt." intro="Två demosidor för påhittade företag, byggda från grunden för att visa vad vi kan göra för ditt." wide>
        <ul className="demos">
          {DEMOS.map(d => (
            <li key={d.to}>
              <Link className="demo-card" to={d.to}>
                <div className="demo-media"><DemoVideo className="demo-video" src={d.video} poster={d.poster} /></div>
                <div className="demo-body">
                  <h3>{d.name}<Icon n="arrow" /></h3>
                  <p className="demo-type">{d.type}</p>
                  <p>{d.text}</p>
                  <ul className="pts">{d.tags.map(t => <li key={t}>{t}</li>)}</ul>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <p className="pg-note">Företagen är påhittade och sidorna är demos.</p>
      </Section>
      <Cta title="Vill du ha något liknande?" />
    </>
  )
}
