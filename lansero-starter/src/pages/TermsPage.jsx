import { Link } from 'react-router-dom'
import LegalPage from '../components/LegalPage'
import useSeo from '../useSeo'
import { useLang } from '../i18n'
import { COMPANY, CONTACT } from '../siteConfig'

export default function TermsPage() {
  const { lang, to } = useLang()
  useSeo(to('/villkor'))
  return lang === 'en' ? <TermsEn /> : <TermsSv />
}

function TermsSv() {
  return (
    <LegalPage
      title="Allmänna villkor"
      intro={`Villkoren gäller när du anlitar ${COMPANY.name}${COMPANY.orgNumber ? ` (org.nr ${COMPANY.orgNumber})` : `, som drivs av ${COMPANY.owner}`}, för att ta fram en hemsida, en logotyp eller annan design, eller för tjänster som hosting och support. Står något annat i din offert eller ditt avtal gäller det före villkoren.`}
    >
      <h2>1. Offert och avtal</h2>
      <p>
        Innan vi börjar går vi igenom vad du behöver och skickar en offert med
        vad som ingår, pris och ungefärlig tidsplan. Avtalet gäller när du har
        godkänt offerten skriftligt, till exempel via mejl.
      </p>

      <h2>2. Pris och betalning</h2>
      <p>
        Priset är det vi har kommit överens om i offerten. Vill du lägga till
        något som inte ingår ger vi dig ett pris på det först, och vi gör inget
        extra arbete utan att du har godkänt det.
      </p>
      <p>
        Hemsidan betalas som en engångskostnad. Hosting och support betalas
        med en fast månadskostnad. Betalning sker mot faktura enligt de
        betalningsvillkor som står i offerten och på fakturan. Vid sen
        betalning har vi rätt att ta ut dröjsmålsränta enligt räntelagen och
        lagstadgad påminnelseavgift.
      </p>

      <h2>3. Det här behöver vi från dig</h2>
      <p>
        Du ansvarar för att i tid skicka texter, bilder, logotyper och annat
        material som ska användas i uppdraget. Du ansvarar också för att du har rätt att
        använda materialet. Blir materialet försenat kan leveransen flyttas
        fram lika mycket.
      </p>

      <h2>4. Leverans och godkännande</h2>
      <p>
        Du får se sidan eller designen och lämna synpunkter innan den publiceras
        eller levereras. Vi arbetar med den tills du är nöjd, inom ramen för det
        som ingår i offerten. När du har godkänt den publicerar eller levererar
        vi den.
      </p>

      <h2>5. Vem som äger vad</h2>
      <p>
        När hela beloppet är betalt har du full rätt att använda hemsidan,
        designen och innehållet vi har gjort åt dig. Vi får återanvända
        allmänna tekniska lösningar och kodbitar i andra uppdrag. Vi får också
        visa arbetet som referens, om vi inte har kommit överens om något annat.
      </p>
      <p>
        Typsnitt, bilder från bildbyråer, tillägg och andra tjänster från
        tredje part följer sina egna licenser och villkor.
      </p>

      <h2>6. Hosting och support</h2>
      <p>
        Hosting och support är ett tillval med en fast månadskostnad som står i
        offerten. Det finns ingen bindningstid. Uppsägningstiden är en månad
        räknat från den dag vi tar emot din uppsägning. Vill du flytta sidan
        till ett annat webbhotell hjälper vi dig med det.
      </p>
      <p>
        Med hosting och support når du oss dygnet runt, alla dagar. Vi rättar fel och
        gör ändringar på sidan som ingår i abonnemanget. Större tillägg, som
        nya funktioner eller en webbutik, ger vi dig ett pris på först.
      </p>
      <p>
        Vi använder leverantörer för drift och kan inte ansvara för avbrott hos
        dem, men vi hjälper dig att lösa problemet om något händer.
      </p>

      <h2>7. Ansvar</h2>
      <p>
        Vi gör vårt bästa för att allt ska fungera, men vi ansvarar inte för
        indirekta skador som förlorad försäljning eller utebliven vinst. Vårt
        ansvar är begränsat till det belopp du har betalat för uppdraget. Om du
        är konsument gäller dessutom de rättigheter du har enligt lag, och de
        begränsas inte av villkoren.
      </p>

      <h2>8. Om du vill avbryta</h2>
      <p>
        Du kan avbryta ett pågående uppdrag. Du betalar då för det arbete som
        är utfört fram till dess.
      </p>

      <h2>9. Omständigheter utanför vår kontroll</h2>
      <p>
        Ingen av oss ansvarar för förseningar som beror på saker vi inte kan
        påverka, till exempel krig, naturkatastrofer, myndighetsbeslut eller
        större avbrott hos leverantörer.
      </p>

      <h2>10. Tvister</h2>
      <p>
        Svensk lag gäller. Blir vi oense försöker vi först lösa det tillsammans.
        Går det inte avgörs tvisten av allmän domstol. Är du konsument kan du
        också vända dig till Allmänna reklamationsnämnden (ARN).
      </p>

      <h2>11. Kontakt</h2>
      <p>
        Har du frågor om villkoren kan du mejla oss på{' '}
        <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>. Hur vi hanterar
        personuppgifter står i vår <Link to="/integritetspolicy">integritetspolicy</Link>.
      </p>
    </LegalPage>
  )
}

function TermsEn() {
  return (
    <LegalPage
      lang="en"
      title="Terms and conditions"
      intro={`These terms apply when you hire ${COMPANY.name}${COMPANY.orgNumber ? ` (company registration number ${COMPANY.orgNumber})` : `, run by ${COMPANY.owner},`} to create a website, a logo or other design work, or for services such as hosting and support. If your quote or contract says something else, that takes precedence over these terms.`}
    >
      <p className="legal-note">
        This is a translation of our <Link to="/villkor">Swedish terms and conditions</Link>.
        If the two versions differ, the Swedish version applies.
      </p>

      <h2>1. Quote and contract</h2>
      <p>
        Before we start, we go through what you need and send a quote with
        what is included, the price and an approximate timeline. The contract
        applies once you have accepted the quote in writing, for example by email.
      </p>

      <h2>2. Price and payment</h2>
      <p>
        The price is what we have agreed on in the quote. If you want to add
        something that is not included, we give you a price for it first, and
        we do no extra work without your approval.
      </p>
      <p>
        The website is paid for as a one-off payment. Hosting and support are
        paid for with a fixed monthly fee. Payment is made against an invoice,
        on the payment terms stated in the quote and on the invoice. If payment
        is late, we are entitled to charge interest on late payment under the
        Swedish Interest Act and a statutory reminder fee.
      </p>

      <h2>3. What we need from you</h2>
      <p>
        You are responsible for sending texts, images, logos and other material
        for the assignment in time. You are also responsible for having the right to
        use the material. If the material is late, delivery may be postponed by
        the same amount of time.
      </p>

      <h2>4. Delivery and approval</h2>
      <p>
        You get to see the site or the design and give feedback before it is
        published or delivered. We work on it until you are happy, within what
        is included in the quote. Once you have approved it, we publish or
        deliver it.
      </p>

      <h2>5. Who owns what</h2>
      <p>
        Once the full amount has been paid, you have the full right to use the
        website, the design and the content we have made for you. We may reuse
        general technical solutions and pieces of code in other assignments. We
        may also show the work as a reference, unless we have agreed otherwise.
      </p>
      <p>
        Fonts, stock images, plugins and other third-party services follow
        their own licences and terms.
      </p>

      <h2>6. Hosting and support</h2>
      <p>
        Hosting and support is an option with a fixed monthly fee stated in the
        quote. There is no lock-in period. The notice period is one month from
        the day we receive your notice. If you want to move the site to another
        web host, we will help you do it.
      </p>
      <p>
        With hosting and support you can reach us around the clock, every day.
        We fix errors and make the changes to the site that are included in the
        subscription. For larger additions, such as new features or an online
        shop, we give you a price first.
      </p>
      <p>
        We use suppliers to run the sites and cannot be held responsible for
        outages on their side, but we will help you solve the problem if
        something happens.
      </p>

      <h2>7. Liability</h2>
      <p>
        We do our best to make sure everything works, but we are not liable for
        indirect damage such as lost sales or lost profit. Our liability is
        limited to the amount you have paid for the assignment. If you are a
        consumer, you also have the rights the law gives you, and these terms
        do not limit them.
      </p>

      <h2>8. If you want to cancel</h2>
      <p>
        You can cancel an ongoing assignment. You then pay for the work done up
        to that point.
      </p>

      <h2>9. Circumstances beyond our control</h2>
      <p>
        Neither of us is responsible for delays caused by things we cannot
        influence, for example war, natural disasters, decisions by authorities
        or major outages at suppliers.
      </p>

      <h2>10. Disputes</h2>
      <p>
        Swedish law applies. If we disagree, we first try to solve it together.
        If that is not possible, the dispute is settled by a Swedish general
        court. If you are a consumer, you can also turn to the Swedish National
        Board for Consumer Disputes (ARN).
      </p>

      <h2>11. Contact</h2>
      <p>
        If you have questions about the terms, you can email us at{' '}
        <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>. How we handle
        personal data is described in our <Link to="/en/privacy">privacy policy</Link>.
      </p>
    </LegalPage>
  )
}
