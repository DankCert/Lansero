// Every public page. The router, the prerendered HTML, useSeo and the generated
// sitemap.xml all read this list, so a new page only needs to be added here and
// in PAGES in App.jsx. English twins live under /en (see paths.js).
import { WEB_FAQ, LOGO_FAQ, PRICE_FAQ, WEB_FAQ_EN, LOGO_FAQ_EN, PRICE_FAQ_EN } from './faq.js'
import { twinsOf } from './paths.js'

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

// the English twins; their Swedish page is the x-default for search engines
const EN_ROUTES = [
  {
    path: '/en',
    priority: 0.8,
    title: 'Lansero | Web design, websites and logos',
    description: 'Lansero is a design studio that tailor-makes websites and designs logos and graphics for businesses all over Sweden. Websites from 4 900 SEK, no templates.',
  },
  {
    path: '/en/web-design',
    priority: 0.7,
    title: 'Web design and tailor-made websites | Lansero',
    description: 'Web design for businesses all over Sweden. Lansero designs and builds websites by hand: fast, mobile-friendly and built for Google. From 4 900 SEK.',
    jsonLd: faqLd(WEB_FAQ_EN),
  },
  {
    path: '/en/logos',
    priority: 0.7,
    title: 'Logos and graphic design | Lansero',
    description: 'Logos, team logos, mascots and graphics for esports teams, streamers and businesses, in 3D and animation if you like. A fixed price before we start.',
    jsonLd: faqLd(LOGO_FAQ_EN),
  },
  {
    path: '/en/services',
    priority: 0.7,
    title: 'Services: websites, logos and design | Lansero',
    description: 'Tailor-made websites from 4 900 SEK, hosting and support for 499 SEK a month, SEO, e-commerce, logos and 3D. How Lansero builds your website.',
  },
  {
    path: '/en/pricing',
    priority: 0.7,
    title: 'Website prices from 4 900 SEK | Lansero',
    description: 'A website from 4 900 SEK as a one-off payment. Hosting and support for 499 SEK a month with no lock-in period. No fixed packages, a fixed price before we start.',
    jsonLd: faqLd(PRICE_FAQ_EN),
  },
  {
    path: '/en/about',
    priority: 0.6,
    title: 'About | Lansero',
    description: 'Lansero is a design studio that builds websites, logos and design by hand, without templates. Founded by Kevin Khosravi.',
  },
  {
    path: '/en/work',
    priority: 0.7,
    title: 'Work and examples | Lansero',
    description: 'Websites, apps and games built by Lansero: Zenith Esports, RättLön, Sniper League and demo sites with an online shop and online booking.',
  },
  {
    path: '/en/contact',
    priority: 0.7,
    title: 'Contact | Lansero',
    description: 'Tell us about your project and we will get back to you with a free quote. Email, call or add Lansero on Discord.',
  },
  {
    path: '/en/terms',
    priority: 0.2,
    title: 'Terms and conditions | Lansero',
    description: 'The terms that apply when you hire Lansero for design, development, SEO, hosting and support.',
  },
  {
    path: '/en/privacy',
    priority: 0.2,
    title: 'Privacy policy | Lansero',
    description: 'How Lansero handles your personal data when you contact us or become a client.',
  },
].map((r) => ({ ...r, lang: 'en' }))

ROUTES.push(...EN_ROUTES)

// each page with a twin in the other language knows both addresses
for (const r of ROUTES) {
  r.lang ??= 'sv'
  if (!r.noindex) r.twins = twinsOf(r.path)
}

export const NOT_FOUND = {
  path: '/404',
  title: 'Sidan finns inte | Lansero',
  description: 'Sidan du letar efter finns inte.',
  noindex: true,
  lang: 'sv',
}

export function routeMeta(path) {
  return ROUTES.find((r) => r.path === path) ?? NOT_FOUND
}
