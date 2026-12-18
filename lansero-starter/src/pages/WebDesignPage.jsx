import { Link } from 'react-router-dom'
import useSeo from '../useSeo'
import { useLang } from '../i18n'
import { WEB_FAQ, WEB_FAQ_EN } from '../faq'
import { PageHero, Section, Rows, Facts, Faq, Cta, PROCESS, PRICES } from './kit'

const T = {
  sv: {
    word: 'Webbdesign', label: 'Webbdesign',
    title: 'Webbdesign som är gjord för ditt företag.',
    lead: 'Lansero designar och bygger hemsidor för hand, för företag i hela Sverige. Ingen mall och inget sidbyggarverktyg. Du får en snabb sida som fungerar i mobilen och syns på Google.',
    quote: 'Få ett gratis prisförslag', work: 'Se våra arbeten',
    incLabel: 'Det här ingår', incTitle: 'Allt en bra hemsida behöver.',
    inc: [
      { title: 'Egen design', text: 'Sidan ritas för ditt företag och dina kunder, inte utifrån en mall som tusen andra använder.' },
      { title: 'Mobilen först', text: 'De flesta besöker din sida i mobilen. Därför designar vi för mobilen först och gör sedan sidan större.' },
      { title: 'Snabb laddning', text: 'Sidan byggs för hand utan tunga verktyg, så den laddar snabbt även på en långsam uppkoppling.' },
      { title: 'Syns på Google', text: 'Sidtitlar, beskrivningar, sitemap och strukturerad data, så att Google förstår vad du erbjuder.' },
      { title: 'Kontakt och bokning', text: 'Kontaktformulär, onlinebokning eller en webbutik, beroende på vad ditt företag behöver.' },
      { title: 'Sidan är din', text: 'Du betalar en gång för hemsidan och äger den. Hosting och support väljer du till om du vill.' },
    ],
    priceLabel: 'Pris', priceTitle: 'Du vet priset innan vi börjar.', allPrices: 'Se alla priser',
    forLabel: 'Vilka vi bygger för', forTitle: 'Hemsidor för företag i hela Sverige.',
    forIntro: 'Vi jobbar på distans, så det spelar ingen roll var ditt företag finns. Några exempel på vad vi bygger.',
    for: [
      { title: 'Barbershops och salonger', text: 'Prislista, team och onlinebokning där kunden väljer tjänst och tid.', meta: 'Demo: Nordsax', to: '/exempel/nordsax' },
      { title: 'Butiker', text: 'En webbutik med produkter, filter och kundvagn.', meta: 'Demo: Gyllene Kupan', to: '/exempel/gyllene-kupan' },
      { title: 'Esportlag och kreatörer', text: 'Hemsida, logotyp och 3D i samma stil.', meta: 'zenithesports.eu', href: 'https://zenithesports.eu' },
      { title: 'Appar och verktyg', text: 'Webbappar som gör något på riktigt, som att kolla en lönespecifikation.', meta: 'rättalön.se', href: 'https://xn--rttaln-bua2m.se' },
      { title: 'Hantverkare och tjänsteföretag', text: 'En tydlig sida som visar vad du gör och gör det lätt att be om en offert.' },
      { title: 'Restauranger och caféer', text: 'Meny, öppettider och bokning, så att gästerna hittar rätt direkt.' },
    ],
    howLabel: 'Så går det till', howTitle: 'Från första samtal till färdig sida.',
    faqLabel: 'Vanliga frågor', faqTitle: 'Frågor om webbdesign.', faq: WEB_FAQ,
  },
  en: {
    word: 'Web design', label: 'Web design',
    title: 'Web design made for your business.',
    lead: 'Lansero designs and builds websites by hand, for businesses all over Sweden. No templates and no site builders. You get a fast site that works on phones and shows up on Google.',
    quote: 'Get a free quote', work: 'See our work',
    incLabel: 'What is included', incTitle: 'Everything a good website needs.',
    inc: [
      { title: 'Your own design', text: 'The site is designed for your business and your customers, not from a template a thousand others use.' },
      { title: 'Mobile first', text: 'Most people visit your site on their phone. That is why we design for phones first and then scale the site up.' },
      { title: 'Fast loading', text: 'The site is built by hand without heavy tools, so it loads fast even on a slow connection.' },
      { title: 'Found on Google', text: 'Page titles, descriptions, a sitemap and structured data, so Google understands what you offer.' },
      { title: 'Contact and booking', text: 'A contact form, online booking or an online shop, depending on what your business needs.' },
      { title: 'The site is yours', text: 'You pay once for the website and you own it. Hosting and support are an option if you want them.' },
    ],
    priceLabel: 'Price', priceTitle: 'You know the price before we start.', allPrices: 'See all prices',
    forLabel: 'Who we build for', forTitle: 'Websites for businesses all over Sweden.',
    forIntro: 'We work remotely, so it does not matter where your business is. A few examples of what we build.',
    for: [
      { title: 'Barbershops and salons', text: 'Price list, team and online booking where the customer picks a service and a time.', meta: 'Demo: Nordsax', to: '/exempel/nordsax' },
      { title: 'Shops', text: 'An online shop with products, filters and a cart.', meta: 'Demo: Gyllene Kupan', to: '/exempel/gyllene-kupan' },
      { title: 'Esports teams and creators', text: 'Website, logo and 3D in the same style.', meta: 'zenithesports.eu', href: 'https://zenithesports.eu' },
      { title: 'Apps and tools', text: 'Web apps that do something real, like checking a payslip.', meta: 'rättalön.se', href: 'https://xn--rttaln-bua2m.se' },
      { title: 'Tradespeople and service businesses', text: 'A clear site that shows what you do and makes it easy to ask for a quote.' },
      { title: 'Restaurants and cafés', text: 'Menu, opening hours and booking, so guests find what they need right away.' },
    ],
    howLabel: 'How it works', howTitle: 'From the first call to a finished site.',
    faqLabel: 'Questions', faqTitle: 'Questions about web design.', faq: WEB_FAQ_EN,
  },
}

export default function WebDesignPage() {
  const { lang, to } = useLang()
  useSeo(to('/webbdesign'))
  const t = T[lang]
  return (
    <>
      <PageHero word={t.word} label={t.label} title={t.title} lead={t.lead}>
        <Link className="btn" to={to('/kontakt')}>{t.quote}</Link>
        <Link className="link" to={to('/exempel')}>{t.work}</Link>
      </PageHero>
      <Section label={t.incLabel} title={t.incTitle}>
        <Rows items={t.inc} />
      </Section>
      <Section label={t.priceLabel} title={t.priceTitle}>
        <Facts items={PRICES[lang]} />
        <Link className="link pg-more" to={to('/pris')}>{t.allPrices}</Link>
      </Section>
      <Section label={t.forLabel} title={t.forTitle} intro={t.forIntro}>
        <Rows items={t.for} />
      </Section>
      <Section label={t.howLabel} title={t.howTitle}>
        <Rows items={PROCESS[lang]} />
      </Section>
      <Section label={t.faqLabel} title={t.faqTitle}>
        <Faq items={t.faq} />
      </Section>
      <Cta />
    </>
  )
}
