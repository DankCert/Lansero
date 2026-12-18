const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const LIMITS = { name: 100, email: 200, phone: 40, message: 5000 }

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  })
}

function clean(value, max) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

async function handleContact(request, env) {
  let data
  try {
    data = await request.json()
  } catch {
    return json({ ok: false, error: 'invalid_json' }, 400)
  }

  // Honeypot: real visitors never see or fill this field.
  if (clean(data.website, 200)) return json({ ok: true })

  const name = clean(data.name, LIMITS.name)
  const email = clean(data.email, LIMITS.email)
  const phone = clean(data.phone, LIMITS.phone)
  const message = clean(data.message, LIMITS.message)

  if (!name || !message || !EMAIL_RE.test(email)) {
    return json({ ok: false, error: 'invalid_fields' }, 400)
  }

  const details = [`Namn: ${name}`, `E-post: ${email}`]
  if (phone) details.push(`Telefon: ${phone}`)
  const text = [
    details.join('\n'),
    message,
    '---\nSkickat från kontaktformuläret på lansero.se. Svara på det här mejlet för att svara kunden.',
  ].join('\n\n')

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY?.trim()}`,
      'Content-Type': 'application/json',
      'User-Agent': 'lansero-contact-form/1.0',
    },
    body: JSON.stringify({
      from: `Lansero hemsida <${env.CONTACT_FROM}>`,
      to: [env.CONTACT_TO],
      reply_to: `${name.replace(/[<>"]/g, '')} <${email}>`,
      subject: `Ny förfrågan från ${name}`,
      text,
    }),
  })

  if (!res.ok) {
    console.error('Resend send failed', res.status, await res.text())
    return json({ ok: false, error: 'send_failed' }, 502)
  }

  return json({ ok: true })
}

// Pages pass through here so every visitor and search engine ends up on one address,
// https://lansero.se, and gets the same safety headers. Hashed files skip the Worker.
const SITE_HOST = 'lansero.se'

// Pages from the earlier site that Google still knows. Each one moves for good to the page
// that now covers the same thing, so its search value follows instead of ending in a 404.
const MOVED = {
  '/ny-hemsida-foretag': '/webbdesign',
  '/hemsida-for-foretag': '/webbdesign',
  '/hemsida-for-hantverkare': '/webbdesign',
  '/hemsida-for-byggforetag': '/webbdesign',
  '/hemsida-for-frisor': '/webbdesign',
  '/hemsida-for-massor': '/webbdesign',
  '/hemsida-for-konsult': '/webbdesign',
  '/hemsida-pris': '/pris',
  '/projekt': '/exempel',
  '/om-lansero': '/om-oss',
}
const PAGE_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'SAMEORIGIN',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
  'Strict-Transport-Security': 'max-age=31536000',
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)

    if (url.hostname === 'www.' + SITE_HOST || (url.hostname === SITE_HOST && url.protocol === 'http:')) {
      url.protocol = 'https:'
      url.hostname = SITE_HOST
      return Response.redirect(url.toString(), 301)
    }

    const moved = MOVED[url.pathname.replace(/\/+$/, '').toLowerCase()]
    if (moved) return new Response(null, { status: 301, headers: { Location: moved + url.search, ...PAGE_HEADERS } })

    if (url.pathname === '/api/contact') {
      if (request.method !== 'POST') return json({ ok: false, error: 'method_not_allowed' }, 405)
      return handleContact(request, env)
    }
    if (url.pathname.startsWith('/api/')) return json({ ok: false, error: 'not_found' }, 404)

    // /404 is the error page itself: answer with a real 404, never "200 OK", so Google drops it.
    const errorPage = /^\/404(\.html)?$/.test(url.pathname)
    const res = await env.ASSETS.fetch(errorPage ? new Request(new URL('/__not-found__', url), request) : request)

    // The asset server tidies /page/ and /page.html with a temporary 307. Make it permanent,
    // so Google moves any old link value to the clean address instead of keeping both.
    if (res.status === 307 || res.status === 308) {
      const to = new URL(res.headers.get('Location') || '/', url)
      if (to.origin === url.origin) {
        if (!to.search) to.search = url.search
        return new Response(null, { status: 301, headers: { Location: to.pathname + to.search, ...PAGE_HEADERS } })
      }
    }

    const out = new Response(res.body, res)
    for (const [k, v] of Object.entries(PAGE_HEADERS)) out.headers.set(k, v)
    // Hashed file names never change content, so a found file may be kept for a year.
    // A missing one must not be kept at all: right after a deploy a file can be missing for a moment.
    if (res.status === 200 && url.pathname.startsWith('/assets/')) out.headers.set('Cache-Control', 'public, max-age=31536000, immutable')
    else if (res.status === 200 && url.pathname.startsWith('/demos/')) out.headers.set('Cache-Control', 'public, max-age=604800')
    else if (res.status >= 400) out.headers.set('Cache-Control', 'no-store')
    return out
  },
}
