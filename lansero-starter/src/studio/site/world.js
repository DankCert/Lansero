/* lansero.se as one world: one trip around the glass, with six stops:
   0 hero, 1 websites, 2 team logos, 3 demo sites, 4 about, 5 contact.
   Everything here is data; the engine only plays it. */
import { Quaternion, Vector3 } from 'three'
import { frame } from '../engine/layout.js'
import { STOPS, SIDE } from './scroll.js'

const v = (x, y, z) => new Vector3(x, y, z)


/* ---------- the orbit ----------
   The glass never moves: it is the centre of the world. Scrolling takes the camera once
   around it, 72 degrees per stop, and brings it back to the front for "Säg hej".
   Between stops the camera pulls back and rises a little, so every flight is an arc. */
const DEG = Math.PI / 180
const FOV = 35, TAN = Math.tan((FOV / 2) * DEG)
const R = [7, 7.6, 8.4, 8.6, 7.6, 7]               // distance to the glass at each stop
const Y = [0, 0.5, 0.9, 0.4, 0.7, 0]               // camera height at each stop
const FX = 0.42                                    // how far off centre, as a share of half the screen
const MOB_FY = [0.22, 0.42, 0.42, 0.42, 0.42, 0.3] // on a phone the glass sits above the text
const GSIZE = [1, 0.84, 0.8, 0.8, 0.84, 1]

const lerp = (a, b, t) => a + (b - a) * t

/* camera and look point at scroll position u, for a screen of this aspect */
export function orbit(u, aspect, mobile, cam = new Vector3(), look = new Vector3()) {
  const k = Math.min(Math.max(Math.floor(u), 0), STOPS - 1)
  const f = Math.min(Math.max(u - k, 0), 1)
  const arc = Math.sin(Math.PI * f)
  const th = u * 72 * DEG
  const r = lerp(R[k], R[k + 1], f) + 1.7 * arc
  const y = lerp(Y[k], Y[k + 1], f) + 1.3 * arc
  cam.set(Math.sin(th) * r, y, Math.cos(th) * r)
  const dist = Math.hypot(r, y)
  if (mobile) {
    const fy = lerp(MOB_FY[k], MOB_FY[k + 1], f)
    look.set(0, -fy * dist * TAN, 0)
  } else {
    // shift the look point along the camera's right, so the glass sits beside the text
    const side = lerp(SIDE[k], SIDE[k + 1], f)
    const off = side * FX * dist * TAN * Math.min(aspect, 2)
    look.set(-Math.cos(th) * off, 0, Math.sin(th) * off)
  }
  return { cam, look }
}

export function buildPath(mobile) {
  const pos = new Vector3()
  const glassAt = u => {
    const k = Math.min(Math.max(Math.floor(u), 0), STOPS - 1)
    const f = Math.min(Math.max(u - k, 0), 1)
    return { p: pos.set(0, 0, 0), s: lerp(GSIZE[k], GSIZE[k + 1], f) * (mobile ? 0.6 : 1) }
  }

  const strips = []                                 // no light strips: the user found them odd

  // dust: a cloud around the glass, flattened a little, thinning outwards
  const sample = () => {
    const r = 2.6 + Math.pow(Math.random(), 0.75) * 22
    const t = Math.random() * Math.PI * 2, z = Math.random() * 2 - 1, q = Math.sqrt(1 - z * z)
    return [Math.cos(t) * q * r, z * r * 0.5, Math.sin(t) * q * r]
  }

  return { orbit, glassAt, strips, sample, intro: { back: 2.4, seconds: 2.8, turn: 0.42, rise: 0.35 } }
}

/* ---------- the content of each stop ---------- */
export function buildContent(path, aspect, mobile) {
  const fr = Array.from({ length: STOPS + 1 }, (_, k) => {
    const { cam, look } = orbit(k, aspect, mobile)
    return { C: cam, ...frame(cam, look, aspect) }
  })
  const pick = (d, mo) => (mobile ? mo : d)

  // the words drawn into the world
  const D0 = 8.6
  const words = [
    { id: 'hero', text: 'Lansero', position: v(0, 0, -1.6), quaternion: new Quaternion(),
      width: 2 * fr[0].halfW(D0) * (mobile ? 0.82 : 0.86), fade: [-1, -1, 0.45, 0.7], ready: true },
    { id: 'hello', textKey: 'hello', position: v(0, 0, -2.4), quaternion: new Quaternion(),
      width: 2 * fr[5].halfW(9.4) * (mobile ? 0.5 : 0.74), fade: [4.5, 4.9, 9, 9] },
  ]
  // at the text stops a word sits right behind the glass, so the glass always bends a word
  const behind = (id, k, textKey, back, wDesk, wMob) => {
    const C = fr[k].C, p = C.clone().negate().normalize().multiplyScalar(back)
    const D = p.distanceTo(C)
    words.push({ id, textKey, position: p, quaternion: fr[k].face(p), dim: 0.5,
      width: 2 * fr[k].halfW(D) * (mobile ? wMob : wDesk), fade: [k - 0.55, k - 0.12, k + 0.15, k + 0.55] })
  }
  behind('w-web', 1, 'wordWeb', 6, 0.46, 0.9)
  behind('w-design', 2, 'wordDesign', 6, 0.4, 0.78)
  behind('w-work', 3, 'wordWork', 6, 0.44, 0.86)
  behind('w-studio', 4, 'wordStudio', 6, 0.42, 0.8)

  // the work is listed as text, so nothing flat floats in the world
  const tiles = []
  return { words, tiles }
}

/* ---------- the other pages: the same world, one still view ----------
   The camera rests in front of the glass with the glass off to the right (above the
   text on a phone), and the page's own word sits behind it so the glass bends it. */
export function pagePath(mobile) {
  const base = buildPath(mobile)
  const R0 = 7.2
  const still = (u, aspect, mob, cam = new Vector3(), look = new Vector3()) => {
    cam.set(0, 0, R0)
    if (mob) look.set(0, -0.08 * R0 * TAN, 0)
    else look.set(-0.42 * R0 * TAN * Math.min(aspect, 2), 0, 0)
    return { cam, look }
  }
  const pos = new Vector3()
  return { ...base, orbit: still, glassAt: () => ({ p: pos.set(0, 0, 0), s: mobile ? 0.62 : 0.8 }), intro: { back: 3, seconds: 2.2 } }
}

export function pageWords(text, path, aspect, mobile) {
  const { cam, look } = path.orbit(0, aspect, mobile)
  const fr = frame(cam, look, aspect)
  const p = v(0, 0, -4.2)
  const D = p.distanceTo(cam)
  const len = Math.max(text.length, 5)
  // on a narrow screen that is not a phone (a tablet held upright) the word shrinks so it stays inside
  const share = mobile ? Math.min(0.9, 0.11 * len) : Math.min(0.44, 0.056 * len) * Math.min(Math.max(aspect / 1.5, 0.62), 1)
  return [{ id: 'page', text, position: p, quaternion: fr.face(p), dim: 0.62, ready: true,
    width: 2 * fr.halfW(D) * share, fade: [-1, -1, 99, 99] }]
}
