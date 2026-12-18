import useSeo from '../useSeo'
import { useLang } from '../i18n'
import { COPY } from '../studio/site/copy.js'
import { ContactForm, Channels } from '../studio/site/contact.jsx'
import { PageHero } from './kit'

const T = {
  sv: {
    word: 'Hej', label: 'Kontakt', title: 'Berätta om ditt projekt.',
    lead: 'Skriv några rader om ditt företag och vad du behöver, så återkommer vi med ett förslag och ett fast pris. Det är gratis och du binder dig inte till något.',
    formLabel: 'Formulär', formTitle: 'Skicka ett meddelande.',
  },
  en: {
    word: 'Hello', label: 'Contact', title: 'Tell us about your project.',
    lead: 'Write a few lines about your business and what you need, and we will get back to you with a proposal and a fixed price. It is free and you are not committing to anything.',
    formLabel: 'Form', formTitle: 'Send a message.',
  },
}

export default function ContactPage() {
  const { lang, to } = useLang()
  useSeo(to('/kontakt'))
  const t = T[lang]
  const f = COPY[lang].form
  return (
    <>
      <PageHero word={t.word} label={t.label} title={t.title} short lead={t.lead} />
      <section className="pg-sec contact-sec" id="formular">
        <div className="pg-sec-head">
          <p className="label">{t.formLabel}</p>
          <h2 className="pg-h2">{t.formTitle}</h2>
          <Channels f={f} />
        </div>
        <div className="pg-sec-body">
          <ContactForm f={f} idPrefix="k" />
        </div>
      </section>
    </>
  )
}
