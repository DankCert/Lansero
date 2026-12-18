import { Link } from 'react-router-dom'
import useSeo from '../useSeo'
import { useLang } from '../i18n'
import { PRICE_FAQ, PRICE_FAQ_EN } from '../faq'
import { PageHero, Section, Rows, Faq, Cta } from './kit'

const T = {
  sv: {
    word: 'Pris', label: 'Pris', title: 'Hemsida från 4 900 kr.',
    lead: 'Inga fasta paket. Hemsidan betalar du en gång, och priset utgår från vad just din sida behöver. Du vet exakt vad det kostar innan vi börjar.',
    quote: 'Få ett gratis prisförslag',
    plansLabel: 'Priser', plansTitle: 'Två delar. Du väljer själv.',
    plans: [
      { title: 'Hemsida', price: 'Från 4 900 kr', billing: 'Engångskostnad', text: 'Handbyggd för ditt företag. Du betalar en gång och sidan är din.',
        items: ['Egen design, ingen mall', 'Anpassad för mobil och dator', 'Snabb laddning', 'Kontaktformulär', 'Vi jobbar tills du är nöjd'] },
      { title: 'Hosting och support', price: '499 kr/mån', billing: 'Ingen bindningstid', text: 'Vi sköter driften och du når oss när du behöver hjälp.',
        items: ['Hosting och domän', 'SSL-certifikat', 'Support dygnet runt, alla dagar', 'Ändringar ingår', 'En månads uppsägningstid'] },
    ],
    addLabel: 'Tillval', addTitle: 'Lägg till när du vill.',
    add: [
      { title: 'SEO och synlighet', meta: 'Pris enligt offert', text: 'Synlighet på Google när kunder söker efter det du erbjuder.' },
      { title: 'E-handel', meta: 'Pris enligt offert', text: 'En webbutik där dina kunder kan handla direkt på sidan.' },
      { title: 'Logotyper och grafisk design', meta: 'Pris enligt offert', to: '/logotyper', text: 'Logotyp, grafik och 3D i samma stil som hemsidan.' },
    ],
    faqLabel: 'Vanliga frågor', faqTitle: 'Frågor om pris.', faq: PRICE_FAQ,
  },
  en: {
    word: 'Pricing', label: 'Pricing', title: 'Websites from 4 900 SEK.',
    lead: 'No fixed packages. You pay for the website once, and the price depends on what your site needs. You know exactly what it costs before we start.',
    quote: 'Get a free quote',
    plansLabel: 'Prices', plansTitle: 'Two parts. You choose.',
    plans: [
      { title: 'Website', price: 'From 4 900 SEK', billing: 'One-off payment', text: 'Built by hand for your business. You pay once and the site is yours.',
        items: ['Your own design, no template', 'Made for phones and computers', 'Fast loading', 'Contact form', 'We work until you are happy'] },
      { title: 'Hosting and support', price: '499 SEK/mo', billing: 'No lock-in period', text: 'We run the site and you can reach us whenever you need help.',
        items: ['Hosting and domain', 'SSL certificate', 'Support around the clock, every day', 'Changes included', 'One month’s notice'] },
    ],
    addLabel: 'Add-ons', addTitle: 'Add them when you want.',
    add: [
      { title: 'SEO and visibility', meta: 'Priced on request', text: 'Show up on Google when customers search for what you offer.' },
      { title: 'E-commerce', meta: 'Priced on request', text: 'An online shop where your customers can buy straight from the site.' },
      { title: 'Logos and graphic design', meta: 'Priced on request', to: '/logotyper', text: 'A logo, graphics and 3D in the same style as the website.' },
    ],
    faqLabel: 'Questions', faqTitle: 'Questions about pricing.', faq: PRICE_FAQ_EN,
  },
}

export default function PricingPage() {
  const { lang, to } = useLang()
  useSeo(to('/pris'))
  const t = T[lang]
  return (
    <>
      <PageHero word={t.word} label={t.label} title={t.title} lead={t.lead}>
        <Link className="btn" to={to('/kontakt')}>{t.quote}</Link>
      </PageHero>
      <Section label={t.plansLabel} title={t.plansTitle} wide>
        <div className="plans">
          {t.plans.map(p => (
            <article key={p.title} className="plan">
              <h3>{p.title}</h3>
              <p className="plan-price">{p.price}</p>
              <p className="plan-billing">{p.billing}</p>
              <p className="plan-text">{p.text}</p>
              <ul>{p.items.map(i => <li key={i}>{i}</li>)}</ul>
            </article>
          ))}
        </div>
      </Section>
      <Section label={t.addLabel} title={t.addTitle}>
        <Rows items={t.add} />
      </Section>
      <Section label={t.faqLabel} title={t.faqTitle}>
        <Faq items={t.faq} />
      </Section>
      <Cta />
    </>
  )
}
