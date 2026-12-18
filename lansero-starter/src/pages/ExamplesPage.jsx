import { Link } from 'react-router-dom'
import useSeo from '../useSeo'
import { useLang } from '../i18n'
import DemoVideo from '../demos/DemoVideo'
import { Icon } from '../studio/site/contact.jsx'
import { PageHero, Section, Rows, Cta } from './kit'

// the demos are Swedish sites for made-up Swedish businesses, in both languages
const DEMO_MEDIA = {
  '/exempel/gyllene-kupan': { video: '/demos/honung/hero.mp4', poster: '/demos/honung/hero.jpg' },
  '/exempel/nordsax': { video: '/demos/nordsax/hero.mp4', poster: '/demos/nordsax/hero.jpg' },
}

const T = {
  sv: {
    word: 'Arbeten', label: 'Arbeten', title: 'Utvalda arbeten.',
    lead: 'Hemsidor, appar, spel och logotyper vi har gjort, och demosidor du kan testa på riktigt.',
    start: 'Starta ett projekt',
    liveLabel: 'Live', liveTitle: 'Ute på nätet.',
    live: [
      { title: 'Zenith Esports', meta: 'zenithesports.eu', href: 'https://zenithesports.eu', text: 'Svenskt Call of Duty-lag. Logotyp, 3D och hemsida.' },
      { title: 'RättLön', meta: 'rättalön.se', href: 'https://xn--rttaln-bua2m.se', text: 'Kolla din lönespecifikation, lön, tillägg och avdrag direkt i mobilen.' },
      { title: 'Sniper League', meta: 'sniperleague.se', href: 'https://sniperleague.se', text: 'Prickskyttespel i webbläsaren, 1v1 och FFA.' },
    ],
    demoLabel: 'Demosidor', demoTitle: 'Testa dem på riktigt.',
    demoIntro: 'Två demosidor för påhittade företag, byggda från grunden för att visa vad vi kan göra för ditt.',
    demos: [
      { to: '/exempel/gyllene-kupan', name: 'Gyllene Kupan', type: 'Webbutik för en bigård',
        text: 'Varm design kring honungen. Produkter med filter, kundvagn och en mätare för fri frakt.', tags: ['E-handel', 'Kundvagn', 'Video'] },
      { to: '/exempel/nordsax', name: 'Nordsax', type: 'Barbershop',
        text: 'Svart och mässing med prislista, team och en bokning där kunden väljer tjänst, barberare och tid.', tags: ['Onlinebokning', 'Prislista', 'Video'] },
    ],
    note: 'Företagen är påhittade och sidorna är demos.',
    cta: 'Vill du ha något liknande?',
  },
  en: {
    word: 'Work', label: 'Work', title: 'Selected work.',
    lead: 'Websites, apps, games and logos we have made, and demo sites you can try for real.',
    start: 'Start a project',
    liveLabel: 'Live', liveTitle: 'Out on the web.',
    live: [
      { title: 'Zenith Esports', meta: 'zenithesports.eu', href: 'https://zenithesports.eu', text: 'Swedish Call of Duty team. Logo, 3D and website.' },
      { title: 'RättLön', meta: 'rättalön.se', href: 'https://xn--rttaln-bua2m.se', text: 'Check your payslip, pay, supplements and deductions right on your phone.' },
      { title: 'Sniper League', meta: 'sniperleague.se', href: 'https://sniperleague.se', text: 'A sniper game in the browser, 1v1 and FFA.' },
    ],
    demoLabel: 'Demo sites', demoTitle: 'Try them for real.',
    demoIntro: 'Two demo sites for made-up businesses, built from scratch to show what we can do for yours. The demos are in Swedish.',
    demos: [
      { to: '/exempel/gyllene-kupan', name: 'Gyllene Kupan', type: 'Online shop for a bee farm',
        text: 'A warm design built around the honey. Products with filters, a cart and a free-shipping meter.', tags: ['E-commerce', 'Cart', 'Video'] },
      { to: '/exempel/nordsax', name: 'Nordsax', type: 'Barbershop',
        text: 'Black and brass with a price list, the team and booking where the customer picks a service, a barber and a time.', tags: ['Online booking', 'Price list', 'Video'] },
    ],
    note: 'The businesses are made up and the sites are demos.',
    cta: 'Want something like this?',
  },
}

export default function ExamplesPage() {
  const { lang, to } = useLang()
  useSeo(to('/exempel'))
  const t = T[lang]
  return (
    <>
      <PageHero word={t.word} label={t.label} title={t.title} lead={t.lead}>
        <Link className="btn" to={to('/kontakt')}>{t.start}</Link>
      </PageHero>
      <Section label={t.liveLabel} title={t.liveTitle}>
        <Rows items={t.live} />
      </Section>
      <Section label={t.demoLabel} title={t.demoTitle} intro={t.demoIntro} wide>
        <ul className="demos">
          {t.demos.map(d => (
            <li key={d.to}>
              <Link className="demo-card" to={d.to}>
                <div className="demo-media"><DemoVideo className="demo-video" src={DEMO_MEDIA[d.to].video} poster={DEMO_MEDIA[d.to].poster} /></div>
                <div className="demo-body">
                  <h3>{d.name}<Icon n="arrow" /></h3>
                  <p className="demo-type">{d.type}</p>
                  <p>{d.text}</p>
                  <ul className="pts">{d.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <p className="pg-note">{t.note}</p>
      </Section>
      <Cta title={t.cta} />
    </>
  )
}
