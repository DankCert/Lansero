/* Bars of light in the dark. Each one has a bright core and a soft falloff instead of
   a hard edge, so the glass refracts a smooth band rather than a sharp line. */
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { input, ss } from './input.js'
import { AdditiveBlending, Color } from 'three'

const Y = new Color('#F4DA40'), W = new Color('#FFF6D6')
const SPREAD = 10

const vert = /* glsl */`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`
const frag = /* glsl */`
uniform vec3 uCol; uniform float uAxis, uFade; varying vec2 vUv;
void main(){
  vec2 q = (vUv - .5) * 2.;
  float across = mix(q.x, q.y, uAxis), along = mix(q.y, q.x, uAxis);
  float core = exp(-pow(across / .1, 2.));
  float halo = .22 * exp(-pow(across / .5, 2.));
  float ends = smoothstep(1., .55, abs(along));
  gl_FragColor = vec4(uCol * (core + halo) * ends * uFade, 1.);
}`

export function Strips({ cfg, strips }) {
  const k = cfg.light.strips / 6
  const items = useMemo(() => strips.map(s => {
    const axis = s.s[0] < s.s[1] ? 0 : 1
    const size = axis === 0 ? [s.s[0] * SPREAD, s.s[1]] : [s.s[0], s.s[1] * SPREAD]
    return { s, size, U: { uCol: { value: new Color() }, uAxis: { value: axis }, uFade: { value: 1 } } }
  }), [strips])
  const refs = useRef([])
  useFrame(() => {
    const u = input.ps
    items.forEach((it, i) => {
      const w = it.s.show || [-9, -9, 99, 99]
      const f = (w[0] < 0 ? 1 : ss(w[0], w[1], u)) * (1 - ss(w[2], w[3], u))
      const mesh = refs.current[i]
      if (!mesh) return
      mesh.material.uniforms.uCol.value.copy(it.s.c === 'y' ? Y : W).multiplyScalar(it.s.k * k)
      mesh.material.uniforms.uFade.value = f
      mesh.visible = f > 0.002
    })
  })
  return items.map((it, i) => (
    <mesh key={i} ref={el => (refs.current[i] = el)} position={it.s.p} rotation={it.s.q ? undefined : it.s.r || [0, 0, 0]} quaternion={it.s.q}>
      <planeGeometry args={it.size} />
      <shaderMaterial vertexShader={vert} fragmentShader={frag} uniforms={it.U} transparent depthWrite={false} blending={AdditiveBlending} toneMapped={false} />
    </mesh>
  ))
}
