/* The way in, second half: the name's letters turn into glass. A last post pass draws the
   word from a signed distance field the loader builds, so the letters stay sharp however
   far the view dives into them. Inside each letter the finished frame of the world is bent
   by a rounded rim, split a little by colour and lit from the pointer's side; while diving,
   the view is smeared outward from the dive point for a sense of speed. */
import { useEffect, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Effect, EffectAttribute, EffectPass } from 'postprocessing'
import { Color, DataTexture, HalfFloatType, LinearFilter, RedFormat, Uniform, Vector2, Vector4 } from 'three'
import { input } from './input.js'

const frag = /* glsl */`
uniform sampler2D uSdf;
uniform vec4 uBox;
uniform vec2 uRes, uStep, uFocus, uLight;
uniform float uOn, uScale, uFront, uBand, uGlass, uFrame, uBlur, uDmax;
uniform vec3 uBg, uInk, uY;

float sdf(vec2 lp) {
  vec2 t = (lp - uBox.xy) / uBox.zw;
  if (t.x < 0. || t.y < 0. || t.x > 1. || t.y > 1.) return -64.;
  return texture2D(uSdf, t).r;
}

vec3 scene(vec2 uv, vec2 off, vec2 fuv) {
  if (uBlur < .001) return vec3(texture2D(inputBuffer, uv + off).r, texture2D(inputBuffer, uv + off * 1.15).g, texture2D(inputBuffer, uv + off * 1.3).b);
  // a smear outward from the dive point; each pixel starts its taps at a random spot so it reads as speed, not steps
  float j = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  vec3 c = vec3(0.);
  for (int i = 0; i < TAPS; i++) {
    vec2 u = uv - (uv - fuv) * ((float(i) + j) / float(TAPS)) * uBlur;
    c += vec3(texture2D(inputBuffer, u + off).r, texture2D(inputBuffer, u + off * 1.15).g, texture2D(inputBuffer, u + off * 1.3).b);
  }
  return c / float(TAPS);
}

void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
  if (uOn < .5) { outputColor = inputColor; return; }
  vec2 px = vec2(uv.x, 1. - uv.y) * uRes;              // css px, y down, like the loader's layout
  vec2 lp = uFocus + (px - uFocus) / uScale;           // where this pixel is on the word before the dive
  float d = sdf(lp);                                    // letter px from the edge, positive inside
  float ds = d * uScale;                                // the same on screen
  float w = clamp(fwidth(ds), 1e-4, 2.);
  float inside = smoothstep(-.5 * w, .5 * w, ds);
  vec2 fuv = vec2(uFocus.x / uRes.x, 1. - uFocus.y / uRes.y);

  // clear glass like the ball: the view bends at a rounded rim, the thick edge takes on the
  // ball's yellow, and a crisp highlight sits on the side facing the light
  vec2 st = uStep * 1.5;
  vec2 g = vec2(sdf(lp + vec2(st.x, 0.)) - sdf(lp - vec2(st.x, 0.)), sdf(lp + vec2(0., st.y)) - sdf(lp - vec2(0., st.y)));
  vec2 nIn = g / max(length(g), 1e-5);
  float rim = exp(-max(d, 0.) / (uDmax * .24));
  vec2 bend = nIn * rim * uDmax * uScale * .35 * uGlass;
  vec3 c = scene(uv, vec2(bend.x, -bend.y) / uRes, fuv);
  c = mix(c, c * uY * 1.5 + uY * .05, rim * .6 * uGlass);
  float lit = max(dot(-nIn, uLight), 0.), shade = max(dot(nIn, uLight), 0.);
  c += (vec3(1.) * pow(lit, 8.) * smoothstep(.5, .95, rim) * .95 + uY * pow(shade, 6.) * smoothstep(.7, 1., rim) * .3) * uGlass;

  // white until the sweep has passed, with a thin yellow front where it is right now
  float white = smoothstep(uFront - .75, uFront + .75, lp.x);
  float band = (1. - white) * smoothstep(uFront - uBand - .75, uFront - uBand + .75, lp.x);
  vec3 letter = mix(mix(c, uInk, white), uY, band);
  vec3 col = mix(uBg, letter, inside);
  // a hairline yellow frame on each window, one screen pixel wide at any size
  col = mix(col, uY, (1. - smoothstep(0., 1.1 * w, abs(ds))) * uFrame * .55 * (1. - white));
  outputColor = vec4(col, 1.);
}`

class LetterGlassEffect extends Effect {
  constructor(taps) {
    super('LetterGlass', frag, {
      attributes: EffectAttribute.CONVOLUTION,
      defines: new Map([['TAPS', String(taps)]]),
      uniforms: new Map([
        ['uSdf', new Uniform(null)], ['uBox', new Uniform(new Vector4())], ['uRes', new Uniform(new Vector2(1, 1))],
        ['uStep', new Uniform(new Vector2(1, 1))], ['uFocus', new Uniform(new Vector2())], ['uLight', new Uniform(new Vector2(-0.5, -0.86))],
        ['uOn', new Uniform(0)], ['uScale', new Uniform(1)], ['uFront', new Uniform(-1e5)], ['uBand', new Uniform(3)],
        ['uGlass', new Uniform(0)], ['uFrame', new Uniform(0)], ['uBlur', new Uniform(0)], ['uDmax', new Uniform(10)],
        ['uBg', new Uniform(new Color('#050505'))], ['uInk', new Uniform(new Color('#F2F1EC'))], ['uY', new Uniform(new Color('#F4DA40'))],
      ]),
    })
  }
}

export function LetterGlass({ mobile }) {
  const camera = useThree(s => s.camera)
  const size = useThree(s => s.size)
  const effect = useMemo(() => new LetterGlassEffect(mobile ? 8 : 14), [mobile])
  const pass = useMemo(() => new EffectPass(camera, effect), [camera, effect])
  const st = useMemo(() => ({ tex: null, sdf: null, light: new Vector2(-0.5, -0.86) }), [])

  useEffect(() => () => { input.fxReady = false; st.tex?.dispose(); pass.dispose() }, [pass, st])

  useFrame(() => {
    input.fxReady = true
    const U = effect.uniforms, L = input.letters
    if (!L || !L.on || !L.sdf) { U.get('uOn').value = 0; return }
    if (st.sdf !== L.sdf) {
      st.tex?.dispose()
      const t = new DataTexture(L.sdf.data, L.sdf.w, L.sdf.h, RedFormat, HalfFloatType)
      t.minFilter = t.magFilter = LinearFilter
      t.needsUpdate = true
      st.tex = t; st.sdf = L.sdf
    }
    U.get('uSdf').value = st.tex
    U.get('uBox').value.set(...L.sdf.box)
    U.get('uStep').value.set(L.sdf.box[2] / L.sdf.w, L.sdf.box[3] / L.sdf.h)
    U.get('uRes').value.set(size.width, size.height)
    U.get('uFocus').value.set(L.fx, L.fy)
    U.get('uDmax').value = L.dmax
    U.get('uOn').value = 1
    U.get('uScale').value = L.scale
    U.get('uFront').value = L.front
    U.get('uBand').value = L.band
    U.get('uGlass').value = L.glass
    U.get('uFrame').value = L.frame
    U.get('uBlur').value = L.blur
    // the light sits up and to the side of the pointer
    st.light.set(input.x * 0.7 - 0.35, -0.9 - input.y * 0.25).normalize()
    U.get('uLight').value.copy(st.light)
    L.drawn = (L.drawn || 0) + 1
  })

  return <primitive object={pass} dispose={null} />
}
