import { Link } from 'react-router-dom'
import useSeo from '../useSeo'
import { PageHero, Section, Rows, Cta } from './kit'

export default function AboutPage() {
  useSeo('/om-oss')
  return (
    <>
      <PageHero word="Studio" label="Om oss" title="En designstudio som bygger allt för hand."
        lead="Lansero skräddarsyr hemsidor, logotyper och design efter varje kund. Inga färdiga mallar.">
        <Link className="btn" to="/kontakt">Starta ett projekt</Link>
        <Link className="link" to="/exempel">Se våra arbeten</Link>
      </PageHero>
      <Section label="Om Lansero" title="Vi utgår från ditt företag.">
        <div className="prose">
          <p>Lansero är en designstudio som skräddarsyr hemsidor, logotyper och design efter varje kund. Vi utgår från ditt företag, dina kunder och vad det ska uppnå, och bygger därifrån. Inga färdiga mallar.</p>
          <p>Du bestämmer själv hur mycket vi ska ta hand om. Vissa vill bara ha en hemsida. Andra vill att vi också sköter drift och support, och når oss dygnet runt när något behöver ändras. Oavsett vilket vet du vad det kostar innan vi börjar, och vi är inte klara förrän du är nöjd.</p>
          <p>Lansero leds av grundaren Kevin Khosravi, som kombinerar flera års erfarenhet av försäljning med en utbildning inom webbutveckling. Därför bygger vi sidor som gör det enkelt för dina kunder att förstå vad du erbjuder och att höra av sig.</p>
          <p className="sign"><b>Kevin Khosravi</b><span>Grundare, Lansero</span></p>
        </div>
      </Section>
      <Section label="Det här gör vi" title="Tre saker, gjorda ordentligt.">
        <Rows items={[
          { title: 'Webbdesign', meta: 'Hemsidor', to: '/webbdesign', text: 'Skräddarsydda hemsidor, webbutiker och bokningssidor.' },
          { title: 'Logotyper', meta: 'Design', to: '/logotyper', text: 'Teamlogos, maskotar och företagsmärken, i 3D om du vill.' },
          { title: 'Arbeten', meta: 'Exempel', to: '/exempel', text: 'Hemsidor, appar och spel vi har gjort, och demos du kan testa.' },
        ]} />
      </Section>
      <Cta />
    </>
  )
}
