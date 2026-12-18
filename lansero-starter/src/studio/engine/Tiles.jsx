/* Flat pieces of work in the world (logos, screens) with rounded corners and a faint
   rim. Each flies in to its place before its stop and then floats there. */
import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Color, SRGBColorSpace, TextureLoader, VideoTexture } from 'three'
import { input, ss } from './input.js'

const vert = /* glsl */`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`
const frag = /* glsl */`
uniform sampler2D map; uniform vec3 uBg; uniform float uAspect, uRadius, uOpacity, uRim;
varying vec2 vUv;
float sdRound(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
void main(){
  vec2 p = (vUv - .5) * vec2(uAspect, 1.);
  float d = sdRound(p, vec2(uAspect, 1.) * .5, uRadius);
  float aa = fwidth(d) * 1.2;
  float a = 1. - smoothstep(-aa, aa, d);
  vec4 tx = texture2D(map, vUv);
  vec3 col = mix(uBg, tx.rgb, tx.a);
  col += smoothstep(-.018, -.002, d) * uRim;
  gl_FragColor = vec4(col, a * uOpacity);
  #include <colorspace_fragment>
}`

function useMedia(src, video) {
  return useMemo(() => {
    if (!video) { const t = new TextureLoader().load(src); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return { tex: t } }
    const v = document.createElement('video')
    Object.assign(v, { src, muted: true, loop: true, playsInline: true, preload: 'auto', crossOrigin: 'anonymous' })
    v.setAttribute('muted', ''); v.setAttribute('playsinline', '')
    const t = new VideoTexture(v); t.colorSpace = SRGBColorSpace
    return { tex: t, video: v }
  }, [src, video])
}

function Tile({ item }) {
  const m = useRef()
  const { tex, video } = useMedia(item.src, item.video)
  const U0 = useMemo(() => ({
    map: { value: null }, uBg: { value: new Color() }, uAspect: { value: 1 },
    uRadius: { value: 0.06 }, uOpacity: { value: 0 }, uRim: { value: 0.07 },
  }), [])
  useEffect(() => () => { video?.pause(); tex.dispose() }, [tex, video])
  const playing = useRef(false)

  useFrame(state => {
    const U = m.current.material.uniforms
    U.map.value = tex
    U.uBg.value.set(item.bg || '#0d0d10')
    U.uAspect.value = item.size[0] / item.size[1]
    U.uRadius.value = item.radius ?? 0.06
    const u = input.ps, s = item.stop
    const k = 1 - Math.pow(1 - ss(s - 0.36 + item.delay, s - 0.03 + item.delay * 0.5, u), 3)
    const o = m.current
    o.position.lerpVectors(item.pose.start, item.pose.end, k)
    o.quaternion.slerpQuaternions(item.pose.qStart, item.pose.qEnd, k)
    const tt = state.clock.elapsedTime
    o.position.addScaledVector(item.up, Math.sin(tt * 0.7 + item.delay * 20) * 0.03 * k)
    o.rotateY(Math.sin(tt * 0.4 + item.delay * 9) * 0.03 * k + input.x * 0.08 * k)
    o.rotateX(-input.y * 0.05 * k)
    U.uOpacity.value = ss(s - 0.36 + item.delay, s - 0.18 + item.delay, u) * (1 - ss(s + 0.12, s + 0.4, u))
    o.visible = U.uOpacity.value > 0.002
    if (video) {
      const want = Math.abs(u - s) < 0.6
      if (want !== playing.current) { playing.current = want; want ? video.play().catch(() => {}) : video.pause() }
    }
  })
  return (
    <mesh ref={m} scale={[item.size[0], item.size[1], 1]}>
      <planeGeometry />
      <shaderMaterial vertexShader={vert} fragmentShader={frag} uniforms={U0} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  )
}

export function Tiles({ items }) {
  return items.map(it => <Tile key={it.id} item={it} />)
}
