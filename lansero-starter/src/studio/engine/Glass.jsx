/* The hero object: a piece of liquid glass. drei's MeshTransmissionMaterial refracts the
   whole scene (dust, light strips, the name), and patchMorph makes the surface flow. */
import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshTransmissionMaterial } from '@react-three/drei'
import { Color, Vector3 } from 'three'
import { patchMorph } from './glsl.js'
import { legAt } from './Rig.jsx'
import { input, TIME_SCALE, ss, introT } from './input.js'

export function Glass({ cfg, path, mobile }) {
  const mesh = useRef(), mat = useRef()
  const U = useMemo(() => ({ uMorphTime: { value: 0 }, uAmp: { value: 0.2 }, uFreq: { value: 0.42 } }), [])
  const samples = mobile ? 6 : 16
  const pos = useMemo(() => new Vector3(), [])
  const s = useRef({ t: 0, energy: 0, lx: 0, ly: 0, mx: 0, my: 0 })

  useLayoutEffect(() => {
    const m = mat.current
    if (!m) return
    const base = m.__lsBase || (m.__lsBase = m.onBeforeCompile)
    m.onBeforeCompile = (sh, r) => { base.call(m, sh, r); patchMorph(sh, U) }
    m.customProgramCacheKey = () => 'lansero-glass-' + samples
    m.needsUpdate = true
  }, [samples, U])

  useFrame((state, dt) => {
    const g = cfg.glass, st = s.current
    st.t += dt * TIME_SCALE
    const moved = Math.hypot(input.x - st.lx, input.y - st.ly)
    st.lx = input.x; st.ly = input.y
    st.energy += (Math.min(moved * 18 + Math.abs(input.vel) * 0.02, 1) - st.energy) * 0.04
    st.mx += (input.x - st.mx) * 0.05; st.my += (input.y - st.my) * 0.05

    U.uMorphTime.value = st.t * g.morphSpeed
    U.uAmp.value = g.morph * (1 + st.energy * 0.6)
    U.uFreq.value = g.morphDetail

    let lift = 0, k = 1
    if (path.glassAt) { const a = path.glassAt(input.ps); pos.copy(a.p); k = a.s }
    else {
      const { leg, i, t } = legAt(path.legs, input.ps)
      const gp = Math.min(t / (leg.glassArrive || 1), 1)
      leg.glass.getPointAt(gp, pos)
      const first = i === 0 ? gp : 1
      lift = mobile ? 0.55 * (1 - ss(0, 1, first)) : 0
      k = mobile ? 0.62 - 0.08 * first : 1
    }
    const intro = introT(2.4)
    const sc = g.size * (0.78 + 0.22 * intro) * k
    const spin = (1 - intro) * 1.2                 // it turns into place as it grows
    mesh.current.position.set(pos.x + st.mx * 0.25, pos.y + st.my * 0.15 + lift, pos.z)
    mesh.current.scale.setScalar(sc)
    mesh.current.rotation.set(st.t * 0.07 - st.my * 0.5, st.t * 0.1 + st.mx * 0.8 + spin, 0)
  })

  return (
    <mesh ref={mesh}>
      <icosahedronGeometry args={[1.35, mobile ? 48 : 80]} />
      <MeshTransmissionMaterial
        ref={mat}
        samples={samples}
        backside={false}
        thickness={cfg.glass.thickness}
        chromaticAberration={cfg.glass.chroma}
        anisotropicBlur={cfg.glass.blur}
        distortion={cfg.glass.distortion}
        distortionScale={0.35}
        temporalDistortion={cfg.glass.distortionSpeed * TIME_SCALE}
        roughness={cfg.glass.roughness}
        ior={1.5}
        color="#ffffff"
        attenuationColor={cfg.glass.tint}
        attenuationDistance={cfg.glass.tintDistance}
        envMapIntensity={cfg.glass.reflections}
        clearcoat={1}
        clearcoatRoughness={0.03}
      />
    </mesh>
  )
}
