/* Thousands of specks of light floating in the world. Each one drifts on its own, is
   pushed aside by the pointer, and turns into a soft bokeh disc when it is out of focus,
   which fakes depth of field without an expensive blur pass. */
import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { AdditiveBlending, BufferAttribute, BufferGeometry, Color } from 'three'
import { input, TIME_SCALE, introT } from './input.js'

const vert = /* glsl */`
attribute vec4 aRand;
uniform float uTime, uSize, uScale, uFocus, uBlur, uMouseK, uAspect;
uniform vec2 uMouse;
varying float vAlpha; varying float vMix; varying float vRing;
void main(){
  vec3 p = position;
  float t = uTime;
  p.x += sin(t*(.17+aRand.x*.23) + aRand.y*6.2831)*(.3+aRand.z*.6);
  p.y += cos(t*(.13+aRand.y*.21) + aRand.x*6.2831)*(.3+aRand.w*.5);
  p.z += sin(t*(.09+aRand.w*.15) + aRand.z*6.2831)*.5;
  vec4 mv = modelViewMatrix * vec4(p, 1.);
  vec4 clip = projectionMatrix * mv;
  vec2 d = clip.xy/clip.w - uMouse; d.x *= uAspect;
  float f = smoothstep(.45, 0., length(d)) * uMouseK * step(0., clip.w);
  mv.xy += normalize(d + 1e-5) * f * (-mv.z) * .12;
  gl_Position = projectionMatrix * mv;
  float depth = -mv.z;
  float coc = abs(depth - uFocus) * uBlur;
  float size = uSize * (.35 + aRand.w*aRand.w*1.7) * (1. + coc);
  gl_PointSize = max(size * uScale / depth, 1.);
  vAlpha = (1. / (1. + coc*coc*.8)) * smoothstep(.3, 1.6, depth) * smoothstep(48., 22., depth);
  vMix = aRand.x;
  vRing = clamp(coc * .45, 0., 1.);
}`
const frag = /* glsl */`
uniform vec3 uColA, uColB; uniform float uBright;
varying float vAlpha; varying float vMix; varying float vRing;
void main(){
  float r = length(gl_PointCoord - .5) * 2.;
  if (r > 1.) discard;
  float core = pow(smoothstep(1., 0., r), 2.);
  float disc = smoothstep(1., .86, r) * (.45 + .55*smoothstep(.55, .95, r));
  float a = mix(core, disc * .6, vRing) * vAlpha;
  vec3 col = mix(uColA, uColB, step(.8, vMix));
  gl_FragColor = vec4(col * uBright, a);
}`

export function Dust({ cfg, sample, mobile }) {
  const { size, camera } = useThree()
  const max = 30000
  const geo = useMemo(() => {
    const g = new BufferGeometry()
    const pos = new Float32Array(max * 3), rnd = new Float32Array(max * 4)
    for (let i = 0; i < max; i++) {
      const q = sample()
      pos[i * 3] = q[0]; pos[i * 3 + 1] = q[1]; pos[i * 3 + 2] = q[2]
      for (let k = 0; k < 4; k++) rnd[i * 4 + k] = Math.random()
    }
    g.setAttribute('position', new BufferAttribute(pos, 3))
    g.setAttribute('aRand', new BufferAttribute(rnd, 4))
    return g
  }, [sample])
  const U = useMemo(() => ({
    uTime: { value: 0 }, uSize: { value: 0.035 }, uScale: { value: 500 }, uFocus: { value: 7 }, uBlur: { value: 0.5 },
    uMouse: { value: [0, 0] }, uMouseK: { value: 0.35 }, uAspect: { value: 1 },
    uColA: { value: new Color() }, uColB: { value: new Color() }, uBright: { value: 1 },
  }), [])
  const t = useRef(0), m = useRef([0, 0])

  useFrame((state, dt) => {
    const d = cfg.dust
    const k = 1 - introT(2.8)                      // the specks are stirred up as the camera flies in, then settle
    t.current += dt * TIME_SCALE * d.speed * (1 + 3 * k * k)
    m.current[0] += (input.x - m.current[0]) * 0.12
    m.current[1] += (input.y - m.current[1]) * 0.12
    const h = state.gl.domElement.height
    U.uTime.value = t.current
    U.uSize.value = d.size
    U.uScale.value = h / (2 * Math.tan((camera.fov * Math.PI) / 360))
    U.uFocus.value = d.focus
    U.uBlur.value = d.blur
    U.uMouse.value = m.current
    U.uMouseK.value = input.touch ? 0 : d.mouse
    U.uAspect.value = size.width / size.height
    U.uColA.value.set(d.color)
    U.uColB.value.set(d.color2)
    U.uBright.value = d.brightness
    geo.setDrawRange(0, Math.round(Math.min(d.count, max) * (mobile ? 0.45 : 1)))
  })

  return (
    <points geometry={geo} frustumCulled={false} renderOrder={2}>
      <shaderMaterial vertexShader={vert} fragmentShader={frag} uniforms={U}
        transparent depthWrite={false} blending={AdditiveBlending} toneMapped={false} />
    </points>
  )
}
