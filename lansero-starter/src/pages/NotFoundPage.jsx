import { Link } from 'react-router-dom'
import useSeo from '../useSeo'
import { PageHero } from './kit'

export default function NotFoundPage() {
  useSeo('/404')
  return (
    <PageHero word="404" label="404" title="Sidan finns inte." lead="Länken kan vara fel eller så har sidan flyttats.">
      <Link className="btn" to="/">Till startsidan</Link>
      <Link className="link" to="/kontakt">Kontakta oss</Link>
    </PageHero>
  )
}
