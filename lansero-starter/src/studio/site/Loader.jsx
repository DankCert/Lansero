import { useEffect, useRef, useState } from 'react'
import { input, MOTION, markReady, holdIntro, releaseIntro } from '../engine/input.js'

/* The way in. The name rises letter by letter and fills from left to right as the site
   really loads (the 3D code, then the world's first frame), leaning a little towards the
   pointer while it waits. Then a yellow line sweeps across and turns the letters into
   glass (engine/LetterGlass.jsx draws that part inside the 3D world, so the glass can
   bend the world behind it), and the view dives through them while the camera flies in.
   Without WebGL the letters become plain windows instead, drawn here on the canvas. */

const WORD = 'Lansero'
const BG = '#050505', DIM = '#262624', INK = '#F2F1EC', Y = '#F4DA40'
let seen = false     // coming back to the home page in the same tab: the short way in
export const firstWayIn = () => !seen

const clamp01 = v => Math.min(Math.max(v, 0), 1)
const ss = (a, b, v) => { const t = clamp01((v - a) / (b - a)); return t * t * (3 - 2 * t) }
const easeOut = t => 1 - Math.pow(1 - clamp01(t), 4)
const easeIn = t => Math.pow(clamp01(t), 2.4)
const easeInOut = t => { t = clamp01(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2 }
const font = fs => `600 ${fs}px "Clash Display", Geist, system-ui, sans-serif`

// where each letter starts, with the font's kerning and the wordmark's tight spacing
function measure(x, fs) {
  x.font = font(fs)
  const ls = -0.03 * fs, xs = []
  for (let i = 0; i < WORD.length; i++) xs.push(x.measureText(WORD.slice(0, i + 1)).width - x.measureText(WORD[i]).width + i * ls)
  const first = x.measureText(WORD[0]), last = x.measureText(WORD[WORD.length - 1]), all = x.measureText(WORD)
  return { xs, left: xs[0] - first.actualBoundingBoxLeft, right: xs[WORD.length - 1] + last.actualBoundingBoxRight, asc: all.actualBoundingBoxAscent }
}

// half floats for the GPU texture, without pulling three into the first bundle
const f32 = new Float32Array(1), u32 = new Uint32Array(f32.buffer)
function toHalf(v) {
  f32[0] = v
  const b = u32[0], sign = (b >>> 16) & 0x8000, e = ((b >>> 23) & 0xff) - 112
  if (e <= 0) return sign
  if (e >= 31) return sign | 0x7c00
  return sign | (e << 10) | ((b & 0x7fffff) >>> 13)
}

// exact Euclidean distance transform (Felzenszwalb and Huttenlocher), one line at a time
const INF = 1e20
function edt1d(grid, offset, stride, length, f, v, z) {
  v[0] = 0; z[0] = -INF; z[1] = INF; f[0] = grid[offset]
  for (let q = 1, k = 0, s = 0; q < length; q++) {
    f[q] = grid[offset + q * stride]
    const q2 = q * q
    do { const r = v[k]; s = (f[q] - f[r] + q2 - r * r) / (q - r) / 2 } while (s <= z[k] && --k > -1)
    k++; v[k] = q; z[k] = s; z[k + 1] = INF
  }
  for (let q = 0, k = 0; q < length; q++) {
    while (z[k + 1] < q) k++
    const r = v[k], qr = q - r
    grid[offset + q * stride] = f[r] + qr * qr
  }
}
function edt(grid, w, h, f, v, z) {
  for (let x = 0; x < w; x++) edt1d(grid, x, w, h, f, v, z)
  for (let y = 0; y < h; y++) edt1d(grid, y * w, 1, w, f, v, z)
}

/* The word as a signed distance field (positive inside, in layout px), so the glass pass can
   draw crisp letters at any zoom. Also finds where to dive: deep inside a letter, as near
   the middle of the screen as possible, and how far to zoom before the letter fills it. */
function buildSdf(L, W, H) {
  const pad = 10, bw = L.right - L.left + pad * 2, bh = L.base - L.top + pad * 2
  const k = Math.min(2, Math.sqrt(1.2e6 / (bw * bh)))
  const sw = Math.ceil(bw * k), sh = Math.ceil(bh * k), box = [L.left - pad, L.top - pad, sw / k, sh / k]
  const o = document.createElement('canvas'); o.width = sw; o.height = sh
  const g = o.getContext('2d')
  g.setTransform(k, 0, 0, k, -box[0] * k, -box[1] * k)
  g.font = L.font; g.fillStyle = '#fff'
  L.xs.forEach((lx, i) => g.fillText(WORD[i], lx, L.base))
  const a = g.getImageData(0, 0, sw, sh).data, n = sw * sh
  const outer = new Float64Array(n).fill(INF), inner = new Float64Array(n)
  for (let i = 0; i < n; i++) {
    const al = a[i * 4 + 3] / 255
    if (al === 0) continue
    if (al === 1) { outer[i] = 0; inner[i] = INF }
    else { const d = 0.5 - al; outer[i] = d > 0 ? d * d : 0; inner[i] = d < 0 ? d * d : 0 }
  }
  const m = Math.max(sw, sh), f = new Float64Array(m), v = new Uint16Array(m), z = new Float64Array(m + 1)
  edt(outer, sw, sh, f, v, z); edt(inner, sw, sh, f, v, z)
  const half = new Uint16Array(n), dist = new Float32Array(n)
  let dmax = 0
  for (let i = 0; i < n; i++) { const d = (Math.sqrt(inner[i]) - Math.sqrt(outer[i])) / k; dist[i] = d; half[i] = toHalf(d); if (d > dmax) dmax = d }
  let fx = W / 2, fy = H / 2, fd = 1, best = Infinity
  for (let i = 0; i < n; i++) {
    if (dist[i] < dmax * 0.8) continue
    const px = box[0] + ((i % sw) + 0.5) / k, py = box[1] + (Math.floor(i / sw) + 0.5) / k, dd = Math.hypot(px - W / 2, py - H / 2)
    if (dd < best) { best = dd; fx = px; fy = py; fd = dist[i] }
  }
  const far = Math.max(Math.hypot(fx, fy), Math.hypot(W - fx, fy), Math.hypot(fx, H - fy), Math.hypot(W - fx, H - fy))
  return { sdf: { data: half, w: sw, h: sh, box }, dmax, fx, fy, smax: (far / Math.max(fd - 0.5, 0.5)) * 1.1 }
}

export function Loader() {
  const root = useRef(null), cvs = useRef(null)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    const el = root.current, c = cvs.current, x = c.getContext('2d')
    const quick = seen || !MOTION
    seen = true
    holdIntro()
    input.lenis?.stop()
    const html = document.documentElement
    const phone = innerWidth < 800
    const SWEEP = quick ? 0.3 : 0.5                       // the yellow line turning the letters to glass
    const DIVE_AT = quick ? 0.35 : 0.62                   // the dive starts
    const DIVE = quick ? 0.8 : phone ? 1.15 : 1.25        // and lasts
    const t0 = performance.now()
    let raf = 0, L = null, W = 0, H = 0, dpr = 1, p = 0, creep = 0, last = t0, openAt = 0, done = false
    let glass = false, handed = false, released = false, readied = false, rt = 0
    const ofs = { x: 0, y: 0 }
    const S = { on: false, sdf: null, drawn: 0, scale: 1, front: -1e5, band: 3, glass: 0, frame: 0, blur: 0, dmax: 10, fx: 0, fy: 0, smax: 1 }
    input.letters = S
    const timers = []

    const layout = () => {
      W = innerWidth; H = innerHeight; dpr = Math.min(devicePixelRatio || 1, 2)
      c.width = Math.round(W * dpr); c.height = Math.round(H * dpr)
      const want = Math.min(W * (phone ? 0.84 : 0.64), 1080)
      const m0 = measure(x, 100), fs = (100 * want) / (m0.right - m0.left), m = measure(x, fs)
      const ox = W / 2 - (m.left + m.right) / 2, base = H / 2 + m.asc / 2
      L = { font: font(fs), xs: m.xs.map(v => v + ox), left: m.left + ox, right: m.right + ox, top: base - m.asc, base, asc: m.asc }
      S.sdf = null
    }

    // the word, each letter rising out of a line at the baseline
    const word = (now, color) => {
      x.fillStyle = color
      for (let i = 0; i < WORD.length; i++) {
        const r = quick ? 0 : 1 - easeOut((now - t0 - 120 - i * 60) / 950)
        x.fillText(WORD[i], L.xs[i], L.base + r * L.asc * 1.12)
      }
    }
    const clip = (x0, x1) => { x.beginPath(); x.rect(x0, L.top - L.asc, x1 - x0, L.base - L.top + L.asc + 1); x.clip() }

    // op is the 2D dive (only without the glass pass); null while loading
    const draw = (now, op) => {
      x.setTransform(1, 0, 0, 1, 0, 0)
      x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1
      x.fillStyle = BG; x.fillRect(0, 0, c.width, c.height)
      if (!L) return
      const s = op == null ? 1 : Math.pow(S.smax, easeIn(op))
      const fx = op == null ? 0 : S.fx, fy = op == null ? 0 : S.fy
      x.setTransform(dpr * s, 0, 0, dpr * s, dpr * (fx * (1 - s) + ofs.x), dpr * (fy * (1 - s) + ofs.y))
      x.font = L.font
      if (op != null) {
        // the letters become holes onto the world, each with a thin yellow frame, and grow over the screen
        x.globalCompositeOperation = 'destination-out'
        word(now, '#000')
        x.globalCompositeOperation = 'source-over'
        const fa = clamp01(op / 0.1) * (1 - clamp01((op - 0.7) / 0.3))
        if (fa > 0.002) {
          x.globalAlpha = fa
          x.strokeStyle = Y; x.lineWidth = (phone ? 1 : 1.25) / s; x.lineJoin = 'round'
          for (let i = 0; i < WORD.length; i++) x.strokeText(WORD[i], L.xs[i], L.base)
          x.globalAlpha = 1
        }
      }
      const cover = op == null ? 1 : 1 - easeOut(op / 0.22)
      if (cover < 0.002) return
      x.globalAlpha = cover
      x.save(); clip(L.left - L.asc, L.right + L.asc); word(now, DIM); x.restore()
      const front = L.left + (L.right - L.left) * p
      x.save(); clip(L.left - L.asc, front); word(now, INK); x.restore()
      if (p > 0.002 && p < 0.998) {
        // a thin yellow edge where the fill is right now
        const bw = Math.max(2, L.asc * 0.018)
        x.save(); clip(front - bw, front); word(now, Y); x.restore()
      }
      x.globalAlpha = 1
    }

    // the glass part, handed to the 3D world's last pass through input.letters
    const glassAt = t => {
      const band = Math.max(2, L.asc * 0.018), sweep = clamp01(t / SWEEP)
      S.band = band
      S.front = sweep < 1 ? L.left - band + (L.right - L.left + band * 2) * easeInOut(sweep) : 1e5
      const op = clamp01((t - DIVE_AT) / DIVE)
      S.scale = Math.pow(S.smax, easeIn(op))
      S.glass = 1 - ss(0.3, 0.7, op)
      S.frame = ss(0, SWEEP, t) * (1 - ss(0.55, 0.85, op))
      S.blur = ss(0.3, 0.75, op) * (1 - ss(0.88, 1, op)) * (phone ? 0.12 : 0.18)
      if (!released && t >= DIVE_AT) { released = true; releaseIntro() }   // the camera starts flying in with the dive
      if (!readied && op >= 0.55) { readied = true; html.classList.add('is-ready') }
    }

    const open = () => {
      // the distance field takes a moment to build: the word is standing still now, so it doesn't show
      if (!S.sdf) Object.assign(S, buildSdf(L, W, H))
      openAt = performance.now()
      el.classList.add('open')
      if (!MOTION) {
        releaseIntro(); html.classList.add('is-ready'); el.classList.add('fade')
        timers.push(setTimeout(finish, 700))
        return
      }
      glass = !!input.fxReady
      if (glass) { S.on = true; glassAt(0) }
      else { releaseIntro(); timers.push(setTimeout(() => html.classList.add('is-ready'), DIVE * 620)) }
    }
    const finish = () => {
      if (done) return
      done = true
      S.on = false
      html.classList.add('is-ready')
      input.lenis?.start()
      setGone(true)
    }

    const tick = now => {
      const dt = Math.min((now - last) / 1000, 0.1); last = now
      if (!input.ready && now - t0 > 8000) markReady()       // never stuck behind the loader
      if (!openAt) {
        // progress follows what has really arrived, and creeps on so it never looks frozen
        const cap = input.ready ? 1 : input.chunk ? 0.93 : 0.55, floor = input.ready ? 1 : input.chunk ? 0.6 : 0
        creep += (cap - creep) * (1 - Math.exp(-dt * (input.chunk ? 0.7 : 1.1)))
        p += (Math.max(floor, creep) - p) * (1 - Math.exp(-dt * (input.ready ? (quick ? 14 : 7) : 3)))
        p = Math.min(p, (now - t0) / 1000 / (quick ? 0.3 : 1.3))
        if (input.ready && L && p > 0.995) p = 1
        // the word leans a little towards the pointer while it waits, and settles before it opens
        const lean = MOTION ? Math.pow(1 - p, 2) : 0
        ofs.x += (input.x * 12 * lean - ofs.x) * (1 - Math.exp(-dt * 5))
        ofs.y += (-input.y * 7 * lean - ofs.y) * (1 - Math.exp(-dt * 5))
        if (p === 1 && L) { ofs.x = ofs.y = 0; open() }
        else { draw(now); raf = requestAnimationFrame(tick); return }
      }
      const t = (now - openAt) / 1000
      if (glass) {
        glassAt(Math.max(t, 0))
        // keep the canvas word up until the glass pass has drawn the same word underneath
        if (!handed && S.drawn >= 2) { handed = true; el.classList.add('handoff') }
        if (!handed) draw(now)
        if (t >= DIVE_AT + DIVE) { finish(); return }
      } else if (MOTION) {
        if (t >= DIVE) { finish(); return }
        draw(now, Math.max(t, 0) / DIVE)
      }
      raf = requestAnimationFrame(tick)
    }

    const fontIn = Promise.race([document.fonts ? document.fonts.load(font(100)) : Promise.resolve(), new Promise(r => setTimeout(r, 2000))])
    fontIn.then(() => { if (!done) { layout(); draw(performance.now()) } })
    const onResize = () => { clearTimeout(rt); rt = setTimeout(() => { if (L && !openAt) layout() }, 120) }
    addEventListener('resize', onResize)
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf); timers.forEach(clearTimeout); clearTimeout(rt); removeEventListener('resize', onResize)
      S.on = false
      releaseIntro(); input.lenis?.start(); html.classList.add('is-ready')
    }
  }, [])

  if (gone) return null
  return (
    <div className="loader" ref={root} aria-hidden="true">
      <canvas ref={cvs} />
    </div>
  )
}
