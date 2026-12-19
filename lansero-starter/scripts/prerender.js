// Renders every route to static HTML after `vite build` and the SSR build.
import { readFileSync, writeFileSync, rmSync, mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')
const serverDir = resolve(root, 'dist-server')

const { render, ROUTES, NOT_FOUND, SITE_URL } = await import(
  new URL(`file:///${resolve(serverDir, 'entry-server.js').replace(/\\/g, '/')}`).href
)

const template = readFileSync(resolve(dist, 'index.html'), 'utf8')

// start the 3D code a page will ask for once it runs, fetched while the page's own script
// is still loading (the fonts are already preloaded by index.html)
const manifest = JSON.parse(readFileSync(resolve(dist, '.vite/manifest.json'), 'utf8'))
const chunkFiles = (key, seen = new Set()) => {
  const c = manifest[key]
  if (!c || seen.has(c.file)) return seen
  seen.add(c.file)
  for (const k of c.imports || []) if (!manifest[k]?.isEntry) chunkFiles(k, seen)
  return seen
}
const preloadJs = (key) => [...chunkFiles(key)].map((f) => `\n    <link rel="modulepreload" crossorigin href="/${f}">`).join('')
const PRELOAD_HOME = preloadJs('src/studio/HomeWorld.jsx')
const PRELOAD_PAGE = preloadJs('src/studio/PageWorld.jsx')


const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function setAttr(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`Template is missing ${pattern}`)
  return html.replace(pattern, (_, before, after) => `${before}${escape(value)}${after}`)
}

const LOCALE = { sv: 'sv_SE', en: 'en_GB' }

function buildPage(meta, url) {
  const pageUrl = SITE_URL + meta.path
  const lang = meta.lang ?? 'sv'
  let html = template.replace('<!--app-html-->', render(url))
  html = setAttr(html, /(<html lang=")[^"]*(")/, lang)
  html = setAttr(html, /(<meta property="og:locale" content=")[^"]*(")/, LOCALE[lang])
  if (lang === 'en') html = setAttr(html, /(<meta property="og:image:alt" content=")[^"]*(")/, 'Lansero, design studio for web design, websites and logos')
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${escape(meta.title)}</title>`)
  html = setAttr(html, /(<meta name="description" content=")[^"]*(")/, meta.description)
  html = setAttr(html, /(<meta name="robots" content=")[^"]*(")/, meta.noindex ? 'noindex' : 'index, follow')
  html = setAttr(html, /(<meta property="og:title" content=")[^"]*(")/, meta.title)
  html = setAttr(html, /(<meta property="og:description" content=")[^"]*(")/, meta.description)
  html = setAttr(html, /(<meta property="og:url" content=")[^"]*(")/, pageUrl)
  const ld = meta.jsonLd ? `<script type="application/ld+json">${JSON.stringify(meta.jsonLd).replace(/</g, '\\u003c')}</script>` : ''
  html = html.replace('<!--page-jsonld-->', ld)
  html = meta.noindex
    ? html.replace(/\s*<link rel="canonical"[^>]*>/, '')
    : setAttr(html, /(<link rel="canonical" href=")[^"]*(")/, pageUrl)
  // the same page in the other language; Swedish is the default
  if (meta.twins) {
    const alt = [['sv', meta.twins.sv], ['en', meta.twins.en], ['x-default', meta.twins.sv]]
      .map(([hl, p]) => `\n    <link rel="alternate" hreflang="${hl}" href="${SITE_URL}${p}" />`).join('')
    html = html.replace(/(<link rel="canonical"[^>]*>)/, `$1${alt}`)
  }
  const world = url === '/' || url === '/en' ? PRELOAD_HOME : url.startsWith('/exempel/') ? '' : PRELOAD_PAGE
  if (world) html = html.replace('</head>', `${world}\n  </head>`)
  return html
}

const outFile = (path) => (path === '/' ? 'index.html' : `${path.slice(1)}.html`)

for (const meta of ROUTES) {
  const file = resolve(dist, outFile(meta.path))
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, buildPage(meta, meta.path))
  console.log(`prerendered ${meta.path} -> ${outFile(meta.path)}`)
}

writeFileSync(resolve(dist, '404.html'), buildPage(NOT_FOUND, '/sidan-finns-inte'))
console.log('prerendered 404 -> 404.html')

rmSync(serverDir, { recursive: true, force: true })
rmSync(resolve(dist, '.vite'), { recursive: true, force: true })   // the manifest was only for the preloads
