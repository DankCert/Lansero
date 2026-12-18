import { Link } from 'react-router-dom'
import useSeo from '../useSeo'
import { useLang } from '../i18n'
import { COPY } from '../studio/site/copy.js'
import { PageHero, Section, Rows, Cta } from './kit'

const T = {
  sv: {
    label: 'Om oss', title: 'En designstudio som bygger allt för hand.',
    lead: 'Lansero skräddarsyr hemsidor, logotyper och design efter varje kund. Inga färdiga mallar.',
    start: 'Starta ett projekt', work: 'Se våra arbeten',
    aboutLabel: 'Om Lansero', aboutTitle: 'Vi utgår från ditt företag.',
    doLabel: 'Det här gör vi', doTitle: 'Hemsidor och design, gjort ordentligt.',
    do: [
      { title: 'Webbdesign', meta: 'Hemsidor', to: '/webbdesign', text: 'Skräddarsydda hemsidor, webbutiker och bokningssidor.' },
      { title: 'Logotyper', meta: 'Design', to: '/logotyper', text: 'Teamlogos, maskotar och företagsmärken, i 3D om du vill.' },
      { title: 'Arbeten', meta: 'Exempel', to: '/exempel', text: 'Hemsidor, appar och spel vi har gjort, och demos du kan testa.' },
    ],
  },
  en: {
    label: 'About', title: 'A design studio that builds everything by hand.',
    lead: 'Lansero tailor-makes websites, logos and design for every client. No ready-made templates.',
    start: 'Start a project', work: 'See our work',
    aboutLabel: 'About Lansero', aboutTitle: 'We start from your business.',
    doLabel: 'What we do', doTitle: 'Websites and design, done properly.',
    do: [
      { title: 'Web design', meta: 'Websites', to: '/webbdesign', text: 'Tailor-made websites, online shops and booking sites.' },
      { title: 'Logos', meta: 'Design', to: '/logotyper', text: 'Team logos, mascots and company marks, in 3D if you like.' },
      { title: 'Work', meta: 'Examples', to: '/exempel', text: 'Websites, apps and games we have made, and demos you can try.' },
    ],
  },
}

export default function AboutPage() {
  const { lang, to } = useLang()
  useSeo(to('/om-oss'))
  const t = T[lang]
  // the same words as the about stop on the home page
  const about = COPY[lang].about
  return (
    <>
      <PageHero word="Studio" label={t.label} title={t.title} lead={t.lead}>
        <Link className="btn" to={to('/kontakt')}>{t.start}</Link>
        <Link className="link" to={to('/exempel')}>{t.work}</Link>
      </PageHero>
      <Section label={t.aboutLabel} title={t.aboutTitle}>
        <div className="prose">
          {about.ps.map(p => <p key={p}>{p}</p>)}
          <p className="sign"><b>{about.name}</b><span>{about.role}</span></p>
        </div>
      </Section>
      <Section label={t.doLabel} title={t.doTitle}>
        <Rows items={t.do} />
      </Section>
      <Cta />
    </>
  )
}
