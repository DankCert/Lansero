/* Shared input for the whole engine: pointer, smooth scroll and scene progress.
   Kept outside React so the render loop can read it every frame without re-renders. */
import Lenis from 'lenis'

const BROWSER = typeof window !== 'undefined'
const q = new URLSearchParams(BROWSER ? location.search : '')
const reduced = BROWSER && matchMedia('(prefers-reduced-motion: reduce)').matches
export const MOTION = q.has('motion') || !reduced     // ?motion forces full motion
export const TIME_SCALE = MOTION ? 1 : 0.2             // reduced motion: same world, much calmer

export const input = {
  x: 0, y: 0,          // pointer in -1..1, y up
  p: 0,                // scene progress 0..1, from scroll
  ps: 0,               // the same, smoothed by the camera rig
  vel: 0,              // scroll velocity
  touch: BROWSER && matchMedia('(pointer: coarse)').matches,   // a phone or tablet: no pointer to follow
  ready: false,        // set when the world has drawn its first real frame
  readyAt: 0,          // performance.now() when ready
  lenis: null,
}

export function startInput() {
  if (input.lenis) return input.lenis
  if (input.touch) {
    const drift = t => { input.x = Math.sin(t * 0.00021) * 0.32; input.y = Math.sin(t * 0.00016 + 1.3) * 0.22; requestAnimationFrame(drift) }
    requestAnimationFrame(drift)
  }
  addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return
    input.x = (e.clientX / innerWidth) * 2 - 1
    input.y = -((e.clientY / innerHeight) * 2 - 1)
  }, { passive: true })
  const lenis = new Lenis({ autoRaf: true, duration: 1.25, smoothWheel: true, prevent: n => n.closest?.('[data-lenis-prevent]') })
  lenis.on('scroll', e => { input.vel = e.velocity })
  input.lenis = lenis
  return lenis
}

export function markReady() {
  if (input.ready) return
  input.ready = true
  input.readyAt = performance.now()
}

export const ss = (a, b, x) => { const t = Math.min(Math.max((x - a) / (b - a), 0), 1); return t * t * (3 - 2 * t) }
export const easeOut = t => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 4)
