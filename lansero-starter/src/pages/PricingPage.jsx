import { Link } from 'react-router-dom'
import useSeo from '../useSeo'
import { PRICE_FAQ } from '../faq'
import { PageHero, Section, Rows, Faq, Cta } from './kit'


const PLANS = [
  { title: 'Hemsida', price: 'Från 4 900 kr', billing: 'Engångskostnad', text: 'Handbyggd för ditt företag. Du betalar en gång och sidan är din.',
    items: ['Egen design, ingen mall', 'Anpassad för mobil och dator', 'Snabb laddning', 'Kontaktformulär', 'Vi jobbar tills du är nöjd'] },
  { title: 'Hosting och support', price: '499 kr/mån', billing: 'Ingen bindningstid', text: 'Vi sköter driften och du når oss när du behöver hjälp.',
    items: ['Hosting och domän', 'SSL-certifikat', 'Support dygnet runt, alla dagar', 'Ändringar ingår', 'En månads uppsägningstid'] },
]

export default function PricingPage() {
  useSeo('/pris')
  return (
    <>
      <PageHero word="Pris" label="Pris" title="Hemsida från 4 900 kr."
        lead="Inga fasta paket. Hemsidan betalar du en gång, och priset utgår från vad just din sida behöver. Du vet exakt vad det kostar innan vi börjar.">
        <Link className="btn" to="/kontakt">Få ett gratis prisförslag</Link>
      </PageHero>
      <Section label="Priser" title="Två delar. Du väljer själv." wide>
        <div className="plans">
          {PLANS.map(p => (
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
      <Section label="Tillval" title="Lägg till när du vill.">
        <Rows items={[
          { title: 'SEO och synlighet', meta: 'Pris enligt offert', text: 'Synlighet på Google när kunder söker efter det du erbjuder.' },
          { title: 'E-handel', meta: 'Pris enligt offert', text: 'En webbutik där dina kunder kan handla direkt på sidan.' },
          { title: 'Logotyper och grafisk design', meta: 'Pris enligt offert', to: '/logotyper', text: 'Logotyp, grafik och 3D i samma stil som hemsidan.' },
        ]} />
      </Section>
      <Section label="Vanliga frågor" title="Frågor om pris.">
        <Faq items={PRICE_FAQ} />
      </Section>
      <Cta />
    </>
  )
}
