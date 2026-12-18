import { Link } from 'react-router-dom'
import useSeo from '../useSeo'
import { WEB_FAQ } from '../faq'
import { PageHero, Section, Rows, Facts, Faq, Cta, PROCESS, PRICES } from './kit'

export default function WebDesignPage() {
  useSeo('/webbdesign')
  return (
    <>
      <PageHero word="Webbdesign" label="Webbdesign"
        title="Webbdesign som är gjord för ditt företag."
        lead="Lansero designar och bygger hemsidor för hand, för företag i hela Sverige. Ingen mall och inget sidbyggarverktyg. Du får en snabb sida som fungerar i mobilen och syns på Google.">
        <Link className="btn" to="/kontakt">Få ett gratis prisförslag</Link>
        <Link className="link" to="/exempel">Se våra arbeten</Link>
      </PageHero>
      <Section label="Det här ingår" title="Allt en bra hemsida behöver.">
        <Rows items={[
          { title: 'Egen design', text: 'Sidan ritas för ditt företag och dina kunder, inte utifrån en mall som tusen andra använder.' },
          { title: 'Mobilen först', text: 'De flesta besöker din sida i mobilen. Därför designar vi för mobilen först och gör sedan sidan större.' },
          { title: 'Snabb laddning', text: 'Sidan byggs för hand utan tunga verktyg, så den laddar snabbt även på en långsam uppkoppling.' },
          { title: 'Syns på Google', text: 'Sidtitlar, beskrivningar, sitemap och strukturerad data, så att Google förstår vad du erbjuder.' },
          { title: 'Kontakt och bokning', text: 'Kontaktformulär, onlinebokning eller en webbutik, beroende på vad ditt företag behöver.' },
          { title: 'Sidan är din', text: 'Du betalar en gång för hemsidan och äger den. Hosting och support väljer du till om du vill.' },
        ]} />
      </Section>
      <Section label="Pris" title="Du vet priset innan vi börjar.">
        <Facts items={PRICES} />
        <Link className="link pg-more" to="/pris">Se alla priser</Link>
      </Section>
      <Section label="Vilka vi bygger för" title="Hemsidor för företag i hela Sverige."
        intro="Vi jobbar på distans, så det spelar ingen roll var ditt företag finns. Några exempel på vad vi bygger.">
        <Rows items={[
          { title: 'Barbershops och salonger', text: 'Prislista, team och onlinebokning där kunden väljer tjänst och tid.', meta: 'Demo: Nordsax', to: '/exempel/nordsax' },
          { title: 'Butiker', text: 'En webbutik med produkter, filter och kundvagn.', meta: 'Demo: Gyllene Kupan', to: '/exempel/gyllene-kupan' },
          { title: 'Esportlag och kreatörer', text: 'Hemsida, logotyp och 3D i samma stil.', meta: 'zenithesports.eu', href: 'https://zenithesports.eu' },
          { title: 'Appar och verktyg', text: 'Webbappar som gör något på riktigt, som att kolla en lönespecifikation.', meta: 'rättalön.se', href: 'https://xn--rttaln-bua2m.se' },
          { title: 'Hantverkare och tjänsteföretag', text: 'En tydlig sida som visar vad du gör och gör det lätt att be om en offert.' },
          { title: 'Restauranger och caféer', text: 'Meny, öppettider och bokning, så att gästerna hittar rätt direkt.' },
        ]} />
      </Section>
      <Section label="Så går det till" title="Från första samtal till färdig sida.">
        <Rows items={PROCESS} />
      </Section>
      <Section label="Vanliga frågor" title="Frågor om webbdesign.">
        <Faq items={WEB_FAQ} />
      </Section>
      <Cta />
    </>
  )
}
