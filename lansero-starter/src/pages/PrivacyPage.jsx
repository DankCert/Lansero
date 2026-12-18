import { Link } from 'react-router-dom'
import LegalPage from '../components/LegalPage'
import useSeo from '../useSeo'
import { useLang } from '../i18n'
import { COMPANY, CONTACT } from '../siteConfig'

export default function PrivacyPage() {
  const { lang, to } = useLang()
  useSeo(to('/integritetspolicy'))
  return lang === 'en' ? <PrivacyEn /> : <PrivacySv />
}

function PrivacySv() {
  return (
    <LegalPage
      title="Integritetspolicy"
      intro="Här förklarar vi vilka personuppgifter vi samlar in, varför vi gör det och vilka rättigheter du har. Vi samlar bara in det vi behöver för att kunna hjälpa dig."
    >
      <h2>Vem ansvarar för dina uppgifter?</h2>
      <p>
        {COMPANY.name}
        {COMPANY.orgNumber
          ? `, organisationsnummer ${COMPANY.orgNumber}`
          : `, som drivs av ${COMPANY.owner}`}
        , {COMPANY.address}, är personuppgiftsansvarig. Du når oss på{' '}
        <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
      </p>

      <h2>Vilka uppgifter vi samlar in</h2>
      <ul>
        <li>Namn, e-postadress och telefonnummer när du kontaktar oss.</li>
        <li>Det du skriver till oss, till exempel en beskrivning av ditt projekt.</li>
        <li>Företagsnamn, adress och faktureringsuppgifter om du blir kund.</li>
        <li>Material du skickar till oss för hemsidan, som texter och bilder.</li>
      </ul>

      <h2>Varför vi använder dem</h2>
      <ul>
        <li>
          För att svara på din förfrågan och ge dig ett prisförslag. Det gör vi
          med stöd av vårt berättigade intresse av att kunna svara dem som hör av sig.
        </li>
        <li>
          För att genomföra uppdraget om du blir kund. Det gör vi för att
          fullgöra vårt avtal med dig.
        </li>
        <li>
          För bokföring och fakturering. Det gör vi för att bokföringslagen
          kräver det.
        </li>
      </ul>

      <h2>Hur länge vi sparar uppgifterna</h2>
      <p>
        Förfrågningar som inte leder till ett uppdrag raderar vi senast 12
        månader efter vår senaste kontakt. Uppgifter om kunder sparar vi så
        länge uppdraget pågår och så länge vi behöver dem för support eller
        garantifrågor. Bokföringsunderlag sparar vi i sju år efter utgången av
        det kalenderår då räkenskapsåret avslutades, enligt bokföringslagen.
      </p>

      <h2>Vilka som kan få ta del av uppgifterna</h2>
      <p>
        Vi säljer aldrig dina uppgifter. De kan behandlas av leverantörer som
        hjälper oss att driva verksamheten, till exempel e-post, webbhotell och
        bokföring. De får bara använda uppgifterna för att utföra tjänsten åt oss.
      </p>
      <p>
        Om du kontaktar oss via Discord gäller även Discords egen
        integritetspolicy. Discord är ett amerikanskt företag, vilket innebär
        att uppgifterna kan föras över till USA.
      </p>

      <h2>Kakor och besöksstatistik</h2>
      <p>
        Den här webbplatsen använder inga kakor. För att se hur sidan används
        mäter vi besök med Cloudflare Web Analytics. Verktyget sparar inget i
        din webbläsare och känner inte igen dig mellan besök. Vi ser bara
        samlad statistik, till exempel vilka sidor som besöks, vilken sida
        besökaren kom från, typ av webbläsare, land och hur snabbt sidan laddar.
        Vi gör det med stöd av vårt berättigade intresse av att förbättra sidan.
      </p>
      <p>
        Sidan drivs av Cloudflare, som också är vårt webbhotell. Cloudflare kan
        spara tekniska loggar, som IP-adresser, för att hålla sidan säker och
        fungerande. Cloudflare är ett amerikanskt företag och är anslutet till
        EU-U.S. Data Privacy Framework. Typsnitt och video laddas från vår egen
        webbplats, inte från någon annan tredje part.
      </p>

      <h2>Dina rättigheter</h2>
      <p>Enligt dataskyddsförordningen (GDPR) har du rätt att:</p>
      <ul>
        <li>få veta vilka uppgifter vi har om dig och få en kopia av dem,</li>
        <li>få felaktiga uppgifter rättade,</li>
        <li>få dina uppgifter raderade, om vi inte måste spara dem enligt lag,</li>
        <li>invända mot eller begära att vi begränsar hur vi använder dem,</li>
        <li>få ut uppgifter du gett oss i ett format som går att flytta.</li>
      </ul>
      <p>
        Mejla oss på <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> om
        du vill använda någon av dina rättigheter. Är du inte nöjd med hur vi
        hanterar dina uppgifter kan du klaga hos Integritetsskyddsmyndigheten
        (IMY) på <a href="https://www.imy.se" target="_blank" rel="noreferrer">imy.se</a>.
      </p>

      <h2>Ändringar</h2>
      <p>
        Vi kan uppdatera policyn om vi ändrar hur vi hanterar personuppgifter.
        Datumet högst upp visar när den senast ändrades. Våra{' '}
        <Link to="/villkor">allmänna villkor</Link> gäller när du anlitar oss.
      </p>
    </LegalPage>
  )
}

function PrivacyEn() {
  return (
    <LegalPage
      lang="en"
      title="Privacy policy"
      intro="Here we explain which personal data we collect, why we do it and what rights you have. We only collect what we need to be able to help you."
    >
      <p className="legal-note">
        This is a translation of our <Link to="/integritetspolicy">Swedish privacy policy</Link>.
        If the two versions differ, the Swedish version applies.
      </p>

      <h2>Who is responsible for your data?</h2>
      <p>
        {COMPANY.name}
        {COMPANY.orgNumber
          ? `, company registration number ${COMPANY.orgNumber}`
          : `, run by ${COMPANY.owner}`}
        , {COMPANY.address}, Sweden, is the data controller. You can reach us at{' '}
        <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
      </p>

      <h2>What data we collect</h2>
      <ul>
        <li>Your name, email address and phone number when you contact us.</li>
        <li>What you write to us, for example a description of your project.</li>
        <li>Company name, address and billing details if you become a client.</li>
        <li>Material you send us for the website, such as texts and images.</li>
      </ul>

      <h2>Why we use it</h2>
      <ul>
        <li>
          To answer your enquiry and give you a quote. We do this on the basis
          of our legitimate interest in being able to reply to people who get in touch.
        </li>
        <li>
          To carry out the work if you become a client. We do this to fulfil
          our contract with you.
        </li>
        <li>
          For accounting and invoicing. We do this because the Swedish
          Bookkeeping Act requires it.
        </li>
      </ul>

      <h2>How long we keep the data</h2>
      <p>
        Enquiries that do not lead to an assignment are deleted no later than
        12 months after our last contact. Client data is kept for as long as
        the assignment lasts and for as long as we need it for support or
        warranty matters. Accounting records are kept for seven years after
        the end of the calendar year in which the financial year ended, as
        required by the Swedish Bookkeeping Act.
      </p>

      <h2>Who may receive the data</h2>
      <p>
        We never sell your data. It may be processed by suppliers who help us
        run the business, for example email, web hosting and accounting. They
        may only use the data to provide their service to us.
      </p>
      <p>
        If you contact us on Discord, Discord’s own privacy policy also
        applies. Discord is an American company, which means the data may be
        transferred to the United States.
      </p>

      <h2>Cookies and visitor statistics</h2>
      <p>
        This website does not use cookies. To see how the site is used, we
        measure visits with Cloudflare Web Analytics. The tool stores nothing
        in your browser and does not recognise you between visits. We only see
        aggregated statistics, for example which pages are visited, which page
        the visitor came from, the type of browser, the country and how fast
        the page loads. We do this on the basis of our legitimate interest in
        improving the site.
      </p>
      <p>
        The site runs on Cloudflare, which is also our web host. Cloudflare may
        keep technical logs, such as IP addresses, to keep the site secure and
        working. Cloudflare is an American company and is certified under the
        EU-U.S. Data Privacy Framework. Fonts and video are loaded from our own
        website, not from any other third party.
      </p>

      <h2>Your rights</h2>
      <p>Under the General Data Protection Regulation (GDPR) you have the right to:</p>
      <ul>
        <li>know what data we hold about you and get a copy of it,</li>
        <li>have incorrect data corrected,</li>
        <li>have your data deleted, unless the law requires us to keep it,</li>
        <li>object to or ask us to restrict how we use it,</li>
        <li>receive data you have given us in a format that can be moved.</li>
      </ul>
      <p>
        Email us at <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> if
        you want to use any of your rights. If you are not happy with how we
        handle your data, you can complain to the Swedish Authority for Privacy
        Protection (IMY) at <a href="https://www.imy.se" target="_blank" rel="noreferrer">imy.se</a>.
      </p>

      <h2>Changes</h2>
      <p>
        We may update this policy if we change how we handle personal data.
        The date at the top shows when it was last changed. Our{' '}
        <Link to="/en/terms">terms and conditions</Link> apply when you hire us.
      </p>
    </LegalPage>
  )
}
