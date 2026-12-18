// Every public page. The router, the prerendered HTML, useSeo and the generated
// sitemap.xml all read this list, so a new page only needs to be added here and
// in PAGES in App.jsx.
import { WEB_FAQ, LOGO_FAQ, PRICE_FAQ } from './faq.js'

const faqLd = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
})

export const ROUTES = [
  {
    path: '/',
    priority: 1.0,
    title: 'Lansero | Webbdesign, hemsidor och logotyper',
    description: 'Lansero är en designstudio som skräddarsyr hemsidor och gör logotyper och grafisk design för företag i hela Sverige. Hemsida från 4 900 kr, ingen mall.',
  },
  {
    path: '/webbdesign',
    priority: 0.9,
    title: 'Webbdesign och skräddarsydda hemsidor | Lansero',
    description: 'Webbdesign för företag i hela Sverige. Lansero designar och bygger hemsidor för hand: snabba, mobilanpassade och byggda för Google. Från 4 900 kr.',
    jsonLd: faqLd(WEB_FAQ),
  },
  {
    path: '/logotyper',
    priority: 0.8,
    title: 'Logotyper och grafisk design | Lansero',
    description: 'Logotyper, teamlogos, maskotar och grafik för esportlag, streamers och företag, i 3D och animation om du vill. Fast pris innan vi börjar.',
    jsonLd: faqLd(LOGO_FAQ),
  },
  {
    path: '/tjanster',
    priority: 0.9,
    title: 'Tjänster: hemsidor, logotyper och design | Lansero',
    description: 'Skräddarsydda hemsidor från 4 900 kr, hosting och support för 499 kr/mån, SEO, e-handel, logotyper och 3D. Så går det till när Lansero bygger din hemsida.',
  },
  {
    path: '/pris',
    priority: 0.9,
    title: 'Pris för hemsida från 4 900 kr | Lansero',
    description: 'Hemsida från 4 900 kr som engångskostnad. Hosting och support för 499 kr/mån utan bindningstid. Inga fasta paket, fast pris innan vi börjar.',
    jsonLd: faqLd(PRICE_FAQ),
  },
  {
    path: '/om-oss',
    priority: 0.7,
    title: 'Om oss | Lansero',
    description: 'Lansero är en designstudio som bygger hemsidor, logotyper och design för hand, utan mallar. Grundad av Kevin Khosravi.',
  },
  {
    path: '/exempel',
    priority: 0.8,
    title: 'Arbeten och exempel | Lansero',
    description: 'Hemsidor, appar och spel byggda av Lansero: Zenith Esports, RättLön, Sniper League och demosidor med webbutik och onlinebokning.',
  },
  {
    path: '/exempel/gyllene-kupan',
    title: 'Gyllene Kupan | Demo av Lansero',
    description: 'Demo av en webbutik för en bigård, byggd av Lansero. Företaget är påhittat.',
    noindex: true,
    sitemap: false,
    demo: true,
  },
  {
    path: '/exempel/nordsax',
    title: 'Nordsax | Demo av Lansero',
    description: 'Demo av en barbershop med onlinebokning, byggd av Lansero. Företaget är påhittat.',
    noindex: true,
    sitemap: false,
    demo: true,
  },
  {
    path: '/kontakt',
    priority: 0.8,
    title: 'Kontakt | Lansero',
    description: 'Berätta om ditt projekt så hör vi av oss med ett gratis prisförslag. Mejla, ring eller lägg till Lansero på Discord.',
  },
  {
    path: '/villkor',
    priority: 0.3,
    title: 'Allmänna villkor | Lansero',
    description: 'Villkoren som gäller när du anlitar Lansero för design, utveckling, SEO, hosting och support.',
  },
  {
    path: '/integritetspolicy',
    priority: 0.3,
    title: 'Integritetspolicy | Lansero',
    description: 'Så hanterar Lansero dina personuppgifter när du kontaktar oss eller blir kund hos oss.',
  },
]

export const NOT_FOUND = {
  path: '/404',
  title: 'Sidan finns inte | Lansero',
  description: 'Sidan du letar efter finns inte.',
  noindex: true,
}

export function routeMeta(path) {
  return ROUTES.find((r) => r.path === path) ?? NOT_FOUND
}
