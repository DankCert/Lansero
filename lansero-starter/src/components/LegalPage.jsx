import { LEGAL_UPDATED } from '../siteConfig'

export default function LegalPage({ title, intro, children, lang = 'sv' }) {
  return (
    <article className="legal">
      <header className="legal-head">
        <p className="label">{lang === 'sv' ? 'Senast uppdaterad' : 'Last updated'} {LEGAL_UPDATED}</p>
        <h1 className="pg-h1">{title}</h1>
        {intro && <p className="pg-lead">{intro}</p>}
      </header>
      <div className="legal-body">{children}</div>
    </article>
  )
}
