import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { ROUTES } from './src/routes.js'
import { SITE_URL } from './src/siteConfig.js'

function buildSitemap() {
  const lastmod = new Date().toISOString().slice(0, 10)
  const alt = (twins) => (twins ? [['sv', twins.sv], ['en', twins.en], ['x-default', twins.sv]] : [])
    .map(([hl, p]) => `    <xhtml:link rel="alternate" hreflang="${hl}" href="${SITE_URL}${p}"/>`)
  const urls = ROUTES.filter((r) => r.sitemap !== false && !r.noindex).map(({ path, priority, twins }) => [
    '  <url>',
    `    <loc>${SITE_URL}${path}</loc>`,
    ...alt(twins),
    `    <lastmod>${lastmod}</lastmod>`,
    `    <priority>${priority.toFixed(1)}</priority>`,
    '  </url>',
  ].join('\n'))

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n')
}

function buildRobots() {
  return `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
}

function seoFiles() {
  const files = {
    'sitemap.xml': { type: 'application/xml', build: buildSitemap },
    'robots.txt': { type: 'text/plain', build: buildRobots },
  }

  return {
    name: 'seo-files',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const file = files[req.url?.slice(1)]
        if (!file) return next()
        res.setHeader('Content-Type', `${file.type}; charset=utf-8`)
        res.end(file.build())
      })
    },
    generateBundle() {
      for (const [fileName, file] of Object.entries(files)) {
        this.emitFile({ type: 'asset', fileName, source: file.build() })
      }
    },
  }
}

// The headings and the 3D words use Clash Display, so the page asks for it before the CSS arrives.
function preloadFonts() {
  return {
    name: 'preload-fonts',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        const fonts = Object.keys(ctx.bundle || {}).filter((f) => /clash-display-\d+-[\w-]+\.woff2$/.test(f))
        const links = fonts.map((f) => `    <link rel="preload" href="/${f}" as="font" type="font/woff2" crossorigin />`)
        return links.length ? html.replace('</title>', '</title>\n' + links.join('\n')) : html
      },
    },
  }
}

// Every build gets an id. The client bundle knows its own id and /version.json holds the
// id of what is live, so a tab left open across a deploy can tell it runs old code.
const BUILD_ID = Date.now().toString(36)
function buildVersion(isSsrBuild) {
  return {
    name: 'build-version',
    generateBundle() {
      if (!isSsrBuild) this.emitFile({ type: 'asset', fileName: 'version.json', source: JSON.stringify({ v: BUILD_ID }) })
    },
  }
}

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), seoFiles(), preloadFonts(), buildVersion(isSsrBuild)],
  define: { __BUILD__: JSON.stringify(BUILD_ID) },
  server: {
    proxy: { '/api': 'http://localhost:8787' },
  },
  // longer hashes than the default: file names from the deploy of 18 December change,
  // so no browser keeps a missing-file answer it cached for one of them
  build: isSsrBuild ? {} : {
    manifest: true,
    rollupOptions: {
      output: {
        entryFileNames: 'assets/[name]-[hash:10].js',
        chunkFileNames: 'assets/[name]-[hash:10].js',
        assetFileNames: 'assets/[name]-[hash:10][extname]',
      },
    },
  },
}))
