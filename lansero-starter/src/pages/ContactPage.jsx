import useSeo from '../useSeo'
import { COPY } from '../studio/site/copy.js'
import { ContactForm, Channels } from '../studio/site/contact.jsx'
import { PageHero } from './kit'

export default function ContactPage() {
  useSeo('/kontakt')
  const f = COPY.sv.form
  return (
    <>
      <PageHero word="Hej" label="Kontakt" title="Berätta om ditt projekt." short
        lead="Skriv några rader om ditt företag och vad du behöver, så återkommer vi med ett förslag och ett fast pris. Det är gratis och du binder dig inte till något." />
      <section className="pg-sec contact-sec" id="formular">
        <div className="pg-sec-head">
          <p className="label">Formulär</p>
          <h2 className="pg-h2">Skicka ett meddelande.</h2>
          <Channels f={f} />
        </div>
        <div className="pg-sec-body">
          <ContactForm f={f} idPrefix="k" />
        </div>
      </section>
    </>
  )
}
