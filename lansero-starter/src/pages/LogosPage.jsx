import { Link } from 'react-router-dom'
import useSeo from '../useSeo'
import { LOGO_FAQ } from '../faq'
import { PageHero, Section, Rows, Facts, Faq, Cta } from './kit'

export default function LogosPage() {
  useSeo('/logotyper')
  return (
    <>
      <PageHero word="Logotyper" label="Logotyper och grafisk design"
        title="Logotyper som syns, från teamlogga till företagsmärke."
        lead="Vi ritar logotyper, maskotar och grafik för esportlag, streamers och företag, och gör dem levande i 3D och animation.">
        <Link className="btn" to="/kontakt">Få ett gratis prisförslag</Link>
        <a className="link" href="https://zenithesports.eu" target="_blank" rel="noopener">Se Zenith Esports</a>
      </PageHero>
      <Section label="Det här gör vi" title="Design för allt som ska synas.">
        <Rows items={[
          { title: 'Logotyper', text: 'Teamlogos, maskotar, ikoner och ordmärken för företag, ritade från grunden.' },
          { title: '3D och animation', text: 'Loggan i rörelse, för intro, stream och sociala medier. Gjort i After Effects och Cinema 4D.' },
          { title: 'Grafik', text: 'Banners, overlays, profilbilder och Discord-emojis i samma stil som loggan.' },
          { title: 'Visuell identitet', text: 'Färger, typsnitt och hur loggan ska användas, så att allt du visar hänger ihop.' },
        ]} />
      </Section>
      <Section label="Utvalt arbete" title="Zenith Esports.">
        <Rows items={[
          { title: 'Zenith Esports', meta: 'zenithesports.eu', href: 'https://zenithesports.eu', text: 'Svenskt Call of Duty-lag. Logotyp, 3D och hemsida.' },
        ]} />
      </Section>
      <Section label="Det här får du" title="Klar att använda överallt.">
        <Facts items={[
          ['Alla format', 'Från profilbild till banner, med transparent bakgrund.'],
          ['Fast pris', 'Du vet vad det kostar innan vi börjar.'],
          ['Tills du är nöjd', 'Vi jobbar med loggan tills den känns rätt.'],
        ]} />
      </Section>
      <Section label="Så går det till" title="Från idé till färdig logga.">
        <Rows items={[
          { title: 'Samtal', text: 'Du berättar om laget eller företaget och vad loggan ska stå för.' },
          { title: 'Riktning', text: 'Vi tar fram en riktning och visar den för dig innan vi gör klart.' },
          { title: 'Design', text: 'Vi finslipar loggan tills du är nöjd.' },
          { title: 'Leverans', text: 'Du får loggan i de format du behöver, och i 3D eller animation om du vill.' },
        ]} />
      </Section>
      <Section label="Vanliga frågor" title="Frågor om logotyper.">
        <Faq items={LOGO_FAQ} />
      </Section>
      <Cta title="Behöver laget en ny logga?" />
    </>
  )
}
