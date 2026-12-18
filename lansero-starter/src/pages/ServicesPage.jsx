import { Link } from 'react-router-dom'
import useSeo from '../useSeo'
import { useLang } from '../i18n'
import { PageHero, Section, Rows, Cta, PROCESS } from './kit'

const T = {
  sv: {
    word: 'Tjänster', label: 'Tjänster',
    title: 'Hemsidor, logotyper och design. Du väljer vad du behöver.',
    lead: 'Vi börjar med det ditt företag behöver mest, och du lägger till resten när du vill. Du betalar bara för det du använder.',
    quote: 'Få ett gratis prisförslag', prices: 'Se priser',
    listLabel: 'Tjänster', listTitle: 'Det här kan vi göra för dig.',
    list: [
      { title: 'Skräddarsydd hemsida', meta: 'Från 4 900 kr', to: '/webbdesign', text: 'Designad och byggd för hand, från första skiss till färdig sida. Du betalar en gång och sidan är din.', points: ['Egen design', 'Anpassad för mobil', 'Snabb laddning', 'Kontaktformulär'] },
      { title: 'Hosting och support', meta: '499 kr/mån', text: 'Vi sköter driften av din sida och du når oss dygnet runt, alla dagar. Ingen bindningstid.', points: ['Hosting och domän', 'SSL-certifikat', 'Support dygnet runt', 'Ändringar ingår'] },
      { title: 'SEO och synlighet', meta: 'Tillval', text: 'Vi bygger sidan så att Google förstår den och hjälper dig att synas när kunder söker efter det du erbjuder.', points: ['Teknisk SEO', 'Sidtitlar och beskrivningar', 'Google Search Console', 'Lokal synlighet'] },
      { title: 'E-handel', meta: 'Tillval', text: 'En webbutik som är enkel att handla i för dina kunder och enkel att sköta för dig.', points: ['Produktsidor', 'Betalning', 'Frakt', 'Orderhantering'] },
      { title: 'Logotyper och grafisk design', meta: 'Pris enligt offert', to: '/logotyper', text: 'Teamlogos, maskotar och företagsmärken, och grafik i samma stil.', points: ['Logotyper', 'Banners och overlays', 'Discord-emojis', 'Visuell identitet'] },
      { title: '3D och animation', meta: 'Pris enligt offert', text: 'Loggan och varumärket i rörelse, för intro, stream och sociala medier.', points: ['3D-loggor', 'Intron', 'Animerad grafik'] },
    ],
    howLabel: 'Så går det till', howTitle: 'Från första samtal till färdig sida.',
  },
  en: {
    word: 'Services', label: 'Services',
    title: 'Websites, logos and design. You choose what you need.',
    lead: 'We start with what your business needs most, and you add the rest when you want. You only pay for what you use.',
    quote: 'Get a free quote', prices: 'See prices',
    listLabel: 'Services', listTitle: 'What we can do for you.',
    list: [
      { title: 'Tailor-made website', meta: 'From 4 900 SEK', to: '/webbdesign', text: 'Designed and built by hand, from the first sketch to the finished site. You pay once and the site is yours.', points: ['Your own design', 'Made for phones', 'Fast loading', 'Contact form'] },
      { title: 'Hosting and support', meta: '499 SEK/mo', text: 'We run your site and you can reach us around the clock, every day. No lock-in period.', points: ['Hosting and domain', 'SSL certificate', 'Support around the clock', 'Changes included'] },
      { title: 'SEO and visibility', meta: 'Add-on', text: 'We build the site so Google understands it and help you show up when customers search for what you offer.', points: ['Technical SEO', 'Page titles and descriptions', 'Google Search Console', 'Local visibility'] },
      { title: 'E-commerce', meta: 'Add-on', text: 'An online shop that is easy for your customers to buy from and easy for you to run.', points: ['Product pages', 'Payments', 'Shipping', 'Order handling'] },
      { title: 'Logos and graphic design', meta: 'Priced on request', to: '/logotyper', text: 'Team logos, mascots and company marks, and graphics in the same style.', points: ['Logos', 'Banners and overlays', 'Discord emojis', 'Visual identity'] },
      { title: '3D and animation', meta: 'Priced on request', text: 'Your logo and brand in motion, for intros, streams and social media.', points: ['3D logos', 'Intros', 'Animated graphics'] },
    ],
    howLabel: 'How it works', howTitle: 'From the first call to a finished site.',
  },
}

export default function ServicesPage() {
  const { lang, to } = useLang()
  useSeo(to('/tjanster'))
  const t = T[lang]
  return (
    <>
      <PageHero word={t.word} label={t.label} title={t.title} lead={t.lead}>
        <Link className="btn" to={to('/kontakt')}>{t.quote}</Link>
        <Link className="link" to={to('/pris')}>{t.prices}</Link>
      </PageHero>
      <Section label={t.listLabel} title={t.listTitle}>
        <Rows items={t.list} />
      </Section>
      <Section label={t.howLabel} title={t.howTitle}>
        <Rows items={PROCESS[lang]} />
      </Section>
      <Cta />
    </>
  )
}
