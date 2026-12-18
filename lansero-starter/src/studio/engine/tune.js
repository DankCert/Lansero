/* Every look parameter of the world in one place. Open the page with ?tune to get the
   slider panel; "Kopiera inställningar" copies the current values as JSON so they can
   be pasted back into DEFAULTS below. */
import { useControls, button } from 'leva'

export const TUNE = typeof location !== 'undefined' && new URLSearchParams(location.search).has('tune')

export const DEFAULTS = {
  glass: { size: 0.9, morph: 0.2, morphSpeed: 0.1, morphDetail: 0.42, thickness: 0.7, chroma: 0.035, blur: 0,
           distortion: 0.05, distortionSpeed: 0.05, tint: '#F4DA40', tintDistance: 7, roughness: 0, reflections: 1 },
  dust:  { count: 11000, size: 0.03, color: '#F4DA40', color2: '#FFF6D6', brightness: 0.8, speed: 1, focus: 7, blur: 0.5, mouse: 0.35 },
  light: { yellow: 2.6, white: 2.2, top: 1.4, ring: 0.8, strips: 2.2 },
  glow:  { strength: 0.32, threshold: 0.95, radius: 0.6, vignette: 0.55 },
  world: { background: '#050505', horizon: '#14110a', horizonAmount: 0.6, fog: 30 },
  camera: { sway: 0.35, fov: 35 },
}

const r = (v, min, max, step, label) => ({ value: v, min, max, step, label })
let latest = DEFAULTS

// each group: a folder of sliders plus its own reset button
function useGroup(name, key, schema, opts) {
  const [values, set] = useControls(name, () => schema, opts)
  setters[key] = set
  return values
}
const setters = {}
const resetGroup = key => setters[key]?.(DEFAULTS[key])

export function useTune() {
  const g = DEFAULTS
  const glass = useGroup('Glas', 'glass', {
    size: r(g.glass.size, 0.4, 1.6, 0.01, 'Storlek'),
    morph: r(g.glass.morph, 0, 0.6, 0.01, 'Formändring'),
    morphSpeed: r(g.glass.morphSpeed, 0, 0.5, 0.01, 'Formfart'),
    morphDetail: r(g.glass.morphDetail, 0.1, 1.5, 0.01, 'Formdetalj'),
    thickness: r(g.glass.thickness, 0, 4, 0.01, 'Tjocklek'),
    chroma: r(g.glass.chroma, 0, 1, 0.01, 'Regnbåge'),
    blur: r(g.glass.blur, 0, 1, 0.01, 'Frostat'),
    distortion: r(g.glass.distortion, 0, 1.5, 0.01, 'Förvrängning'),
    distortionSpeed: r(g.glass.distortionSpeed, 0, 1, 0.01, 'Förvrängningsfart'),
    tint: { value: g.glass.tint, label: 'Glasfärg' },
    tintDistance: r(g.glass.tintDistance, 0.3, 10, 0.1, 'Färgstyrka (lågt = mer)'),
    roughness: r(g.glass.roughness, 0, 0.5, 0.01, 'Ruggighet'),
    reflections: r(g.glass.reflections, 0, 3, 0.01, 'Reflexer'),
    'Återställ glaset': button(() => resetGroup('glass')),
  })
  const dust = useGroup('Damm', 'dust', {
    count: r(g.dust.count, 0, 30000, 500, 'Antal'),
    size: r(g.dust.size, 0.005, 0.12, 0.001, 'Storlek'),
    color: { value: g.dust.color, label: 'Färg' },
    color2: { value: g.dust.color2, label: 'Färg 2' },
    brightness: r(g.dust.brightness, 0, 4, 0.01, 'Ljusstyrka'),
    speed: r(g.dust.speed, 0, 4, 0.01, 'Fart'),
    focus: r(g.dust.focus, 1, 20, 0.1, 'Skärpeavstånd'),
    blur: r(g.dust.blur, 0, 2, 0.01, 'Oskärpa'),
    mouse: r(g.dust.mouse, 0, 1, 0.01, 'Musens kraft'),
    'Återställ dammet': button(() => resetGroup('dust')),
  }, { collapsed: true })
  const light = useGroup('Ljus', 'light', {
    yellow: r(g.light.yellow, 0, 10, 0.1, 'Gult ljus'),
    white: r(g.light.white, 0, 10, 0.1, 'Vitt ljus'),
    top: r(g.light.top, 0, 6, 0.1, 'Ljus ovanifrån'),
    ring: r(g.light.ring, 0, 4, 0.05, 'Ringreflex'),
    strips: r(g.light.strips, 0, 20, 0.1, 'Ljusremsor i rummet'),
    'Återställ ljuset': button(() => resetGroup('light')),
  }, { collapsed: true })
  const glow = useGroup('Glöd', 'glow', {
    strength: r(g.glow.strength, 0, 3, 0.01, 'Styrka'),
    threshold: r(g.glow.threshold, 0, 2, 0.01, 'Gräns'),
    radius: r(g.glow.radius, 0, 1, 0.01, 'Radie'),
    vignette: r(g.glow.vignette, 0, 1.2, 0.01, 'Mörka hörn'),
    'Återställ glöden': button(() => resetGroup('glow')),
  }, { collapsed: true })
  const world = useGroup('Värld', 'world', {
    background: { value: g.world.background, label: 'Bakgrund' },
    horizon: { value: g.world.horizon, label: 'Horisontljus' },
    horizonAmount: r(g.world.horizonAmount, 0, 2, 0.01, 'Horisontstyrka'),
    fog: r(g.world.fog, 8, 80, 1, 'Dimma (avstånd)'),
    'Återställ världen': button(() => resetGroup('world')),
  }, { collapsed: true })
  const camera = useGroup('Kamera', 'camera', {
    sway: r(g.camera.sway, 0, 1.2, 0.01, 'Följer musen'),
    fov: r(g.camera.fov, 20, 70, 1, 'Vidvinkel'),
    'Återställ kameran': button(() => resetGroup('camera')),
  }, { collapsed: true })
  useControls({
    'Återställ allt': button(() => Object.keys(DEFAULTS).forEach(resetGroup)),
    'Kopiera inställningar': button(() => {
      navigator.clipboard.writeText(JSON.stringify(latest, null, 2))
    }),
  })
  latest = { glass, dust, light, glow, world, camera }
  return latest
}
