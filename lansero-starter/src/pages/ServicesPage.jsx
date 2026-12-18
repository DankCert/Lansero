import { Link } from 'react-router-dom'
import useSeo from '../useSeo'
import { PageHero, Section, Rows, Cta, PROCESS } from './kit'

export default function ServicesPage() {
  useSeo('/tjanster')
  return (
    <>
      <PageHero word="Tjänster" label="Tjänster"
        title="Hemsidor, logotyper och design. Du väljer vad du behöver."
        lead="Vi börjar med det ditt företag behöver mest, och du lägger till resten när du vill. Du betalar bara för det du använder.">
        <Link className="btn" to="/kontakt">Få ett gratis prisförslag</Link>
        <Link className="link" to="/pris">Se priser</Link>
      </PageHero>
      <Section label="Tjänster" title="Det här kan vi göra för dig.">
        <Rows items={[
          { title: 'Skräddarsydd hemsida', meta: 'Från 4 900 kr', to: '/webbdesign', text: 'Designad och byggd för hand, från första skiss till färdig sida. Du betalar en gång och sidan är din.', points: ['Egen design', 'Anpassad för mobil', 'Snabb laddning', 'Kontaktformulär'] },
          { title: 'Hosting och support', meta: '499 kr/mån', text: 'Vi sköter driften av din sida och du når oss dygnet runt, alla dagar. Ingen bindningstid.', points: ['Hosting och domän', 'SSL-certifikat', 'Support dygnet runt', 'Ändringar ingår'] },
          { title: 'SEO och synlighet', meta: 'Tillval', text: 'Vi bygger sidan så att Google förstår den och hjälper dig att synas när kunder söker efter det du erbjuder.', points: ['Teknisk SEO', 'Sidtitlar och beskrivningar', 'Google Search Console', 'Lokal synlighet'] },
          { title: 'E-handel', meta: 'Tillval', text: 'En webbutik som är enkel att handla i för dina kunder och enkel att sköta för dig.', points: ['Produktsidor', 'Betalning', 'Frakt', 'Orderhantering'] },
          { title: 'Logotyper och grafisk design', meta: 'Pris enligt offert', to: '/logotyper', text: 'Teamlogos, maskotar och företagsmärken, och grafik i samma stil.', points: ['Logotyper', 'Banners och overlays', 'Discord-emojis', 'Visuell identitet'] },
          { title: '3D och animation', meta: 'Pris enligt offert', text: 'Loggan och varumärket i rörelse, för intro, stream och sociala medier.', points: ['3D-loggor', 'Intron', 'Animerad grafik'] },
        ]} />
      </Section>
      <Section label="Så går det till" title="Från första samtal till färdig sida.">
        <Rows items={PROCESS} />
      </Section>
      <Cta />
    </>
  )
}
