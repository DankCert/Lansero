/* Large soft pools of light, used behind the glass so it refracts a smooth glow
   instead of hard thin lines. Each one turns to face a given point. */
import { useMemo } from 'react'
import { AdditiveBlending, Color, Object3D, Vector3 } from 'three'

const vert = /* glsl */`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`
const frag = /* glsl */`
uniform vec3 uCol; varying vec2 vUv;
void main(){
  float d = length(vUv - .5) * 2.;
  float a = pow(max(1. - d, 0.), 2.2);
  gl_FragColor = vec4(uCol * a, a);
}`

export function Glows({ glows }) {
  const items = useMemo(() => glows.map(g => {
    const o = new Object3D()
    o.position.set(...g.p)
    o.lookAt(new Vector3(...g.face))
    return { pos: o.position.toArray(), rot: [o.rotation.x, o.rotation.y, o.rotation.z], size: g.size,
             U: { uCol: { value: new Color(g.color).multiplyScalar(g.k) } } }
  }), [glows])
  return items.map((it, i) => (
    <mesh key={i} position={it.pos} rotation={it.rot}>
      <planeGeometry args={[it.size, it.size]} />
      <shaderMaterial vertexShader={vert} fragmentShader={frag} uniforms={it.U} transparent depthWrite={false} blending={AdditiveBlending} toneMapped={false} fog={false} />
    </mesh>
  ))
}
