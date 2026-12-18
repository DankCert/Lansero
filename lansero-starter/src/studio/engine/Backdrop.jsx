/* A far, soft sky around the camera: near-black with a warm glow low on the horizon
   ahead, dithered so the gradient never bands. Keeps the world from being flat black. */
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { BackSide, Color } from 'three'

const vert = /* glsl */`
varying vec3 vDir;
void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`
const frag = /* glsl */`
uniform vec3 uBg, uGlow; uniform float uAmt;
varying vec3 vDir;
void main(){
  vec3 d = normalize(vDir);
  float ahead = smoothstep(-.1, 1., -d.z);
  float band = exp(-pow((d.y + .08) * 3.2, 2.));
  float top = smoothstep(.2, 1., d.y) * .25;
  vec3 c = uBg + uGlow * (ahead * band * uAmt) + uGlow * top * uAmt * .35;
  c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 255.;
  gl_FragColor = vec4(c, 1.);
}`

export function Backdrop({ cfg }) {
  const m = useRef()
  const U = useMemo(() => ({ uBg: { value: new Color() }, uGlow: { value: new Color() }, uAmt: { value: 0.5 } }), [])
  useFrame(({ camera }) => {
    m.current.position.copy(camera.position)
    U.uBg.value.set(cfg.world.background)
    U.uGlow.value.set(cfg.world.horizon)
    U.uAmt.value = cfg.world.horizonAmount
  })
  return (
    <mesh ref={m} renderOrder={-1}>
      <sphereGeometry args={[150, 48, 24]} />
      <shaderMaterial vertexShader={vert} fragmentShader={frag} uniforms={U} side={BackSide} depthWrite={false} fog={false} toneMapped={false} />
    </mesh>
  )
}
