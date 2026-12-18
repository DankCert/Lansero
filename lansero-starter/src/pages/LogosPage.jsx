import { Link } from 'react-router-dom'
import useSeo from '../useSeo'
import { useLang } from '../i18n'
import { LOGO_FAQ, LOGO_FAQ_EN } from '../faq'
import { PageHero, Section, Rows, Facts, Faq, Cta } from './kit'

const T = {
  sv: {
    word: 'Logotyper', label: 'Logotyper och grafisk design',
    title: 'Logotyper som syns, från teamlogga till företagsmärke.',
    lead: 'Vi ritar logotyper, maskotar och grafik för esportlag, streamers och företag, och gör dem levande i 3D och animation.',
    quote: 'Få ett gratis prisförslag', zenith: 'Se Zenith Esports',
    doLabel: 'Det här gör vi', doTitle: 'Design för allt som ska synas.',
    do: [
      { title: 'Logotyper', text: 'Teamlogos, maskotar, ikoner och ordmärken för företag, ritade från grunden.' },
      { title: '3D och animation', text: 'Loggan i rörelse, för intro, stream och sociala medier. Gjort i After Effects och Cinema 4D.' },
      { title: 'Grafik', text: 'Banners, overlays, profilbilder och Discord-emojis i samma stil som loggan.' },
      { title: 'Visuell identitet', text: 'Färger, typsnitt och hur loggan ska användas, så att allt du visar hänger ihop.' },
    ],
    workLabel: 'Utvalt arbete', workTitle: 'Zenith Esports.',
    work: [
      { title: 'Zenith Esports', meta: 'zenithesports.eu', href: 'https://zenithesports.eu', text: 'Svenskt Call of Duty-lag. Logotyp, 3D och hemsida.' },
    ],
    getLabel: 'Det här får du', getTitle: 'Klar att använda överallt.',
    get: [
      ['Alla format', 'Från profilbild till banner, med transparent bakgrund.'],
      ['Fast pris', 'Du vet vad det kostar innan vi börjar.'],
      ['Tills du är nöjd', 'Vi jobbar med loggan tills den känns rätt.'],
    ],
    howLabel: 'Så går det till', howTitle: 'Från idé till färdig logga.',
    how: [
      { title: 'Samtal', text: 'Du berättar om laget eller företaget och vad loggan ska stå för.' },
      { title: 'Riktning', text: 'Vi tar fram en riktning och visar den för dig innan vi gör klart.' },
      { title: 'Design', text: 'Vi finslipar loggan tills du är nöjd.' },
      { title: 'Leverans', text: 'Du får loggan i de format du behöver, och i 3D eller animation om du vill.' },
    ],
    faqLabel: 'Vanliga frågor', faqTitle: 'Frågor om logotyper.', faq: LOGO_FAQ,
    cta: 'Behöver laget en ny logga?',
  },
  en: {
    word: 'Logos', label: 'Logos and graphic design',
    title: 'Logos that stand out, from team logo to company mark.',
    lead: 'We draw logos, mascots and graphics for esports teams, streamers and businesses, and bring them to life in 3D and animation.',
    quote: 'Get a free quote', zenith: 'See Zenith Esports',
    doLabel: 'What we do', doTitle: 'Design for everything that needs to be seen.',
    do: [
      { title: 'Logos', text: 'Team logos, mascots, icons and wordmarks for businesses, drawn from scratch.' },
      { title: '3D and animation', text: 'Your logo in motion, for intros, streams and social media. Made in After Effects and Cinema 4D.' },
      { title: 'Graphics', text: 'Banners, overlays, profile pictures and Discord emojis in the same style as the logo.' },
      { title: 'Visual identity', text: 'Colours, fonts and how the logo should be used, so everything you show fits together.' },
    ],
    workLabel: 'Selected work', workTitle: 'Zenith Esports.',
    work: [
      { title: 'Zenith Esports', meta: 'zenithesports.eu', href: 'https://zenithesports.eu', text: 'Swedish Call of Duty team. Logo, 3D and website.' },
    ],
    getLabel: 'What you get', getTitle: 'Ready to use everywhere.',
    get: [
      ['Every format', 'From profile picture to banner, with a transparent background.'],
      ['Fixed price', 'You know what it costs before we start.'],
      ['Until you are happy', 'We work on the logo until it feels right.'],
    ],
    howLabel: 'How it works', howTitle: 'From idea to finished logo.',
    how: [
      { title: 'Call', text: 'You tell us about the team or the business and what the logo should stand for.' },
      { title: 'Direction', text: 'We work out a direction and show it to you before we finish.' },
      { title: 'Design', text: 'We refine the logo until you are happy.' },
      { title: 'Delivery', text: 'You get the logo in the formats you need, and in 3D or animation if you like.' },
    ],
    faqLabel: 'Questions', faqTitle: 'Questions about logos.', faq: LOGO_FAQ_EN,
    cta: 'Does your team need a new logo?',
  },
}

export default function LogosPage() {
  const { lang, to } = useLang()
  useSeo(to('/logotyper'))
  const t = T[lang]
  return (
    <>
      <PageHero word={t.word} label={t.label} title={t.title} lead={t.lead}>
        <Link className="btn" to={to('/kontakt')}>{t.quote}</Link>
        <a className="link" href="https://zenithesports.eu" target="_blank" rel="noopener">{t.zenith}</a>
      </PageHero>
      <Section label={t.doLabel} title={t.doTitle}>
        <Rows items={t.do} />
      </Section>
      <Section label={t.workLabel} title={t.workTitle}>
        <Rows items={t.work} />
      </Section>
      <Section label={t.getLabel} title={t.getTitle}>
        <Facts items={t.get} />
      </Section>
      <Section label={t.howLabel} title={t.howTitle}>
        <Rows items={t.how} />
      </Section>
      <Section label={t.faqLabel} title={t.faqTitle}>
        <Faq items={t.faq} />
      </Section>
      <Cta title={t.cta} />
    </>
  )
}
