/* A word as an object in the world, drawn from the real Clash Display font. It sits
   behind the glass so the glass refracts it. It dissolves when the camera passes it. */
import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { CanvasTexture, SRGBColorSpace, Vector3 } from 'three'
import { input, markReady, introT, ss } from './input.js'

async function drawText(text) {
  try { await document.fonts.load('600 200px "Clash Display"') } catch (e) {}
  const c = document.createElement('canvas'), x = c.getContext('2d')
  const fs = 440, font = `600 ${fs}px "Clash Display", Geist, sans-serif`
  const set = () => { x.font = font; if ('letterSpacing' in x) x.letterSpacing = `${-fs * 0.03}px` }
  set()
  c.width = Math.ceil(x.measureText(text).width) + 60
  c.height = Math.round(fs * 1.05)
  set()
  x.fillStyle = '#ffffff'
  x.fillText(text, 30, fs * 0.8)
  const tex = new CanvasTexture(c)
  tex.colorSpace = SRGBColorSpace
  tex.anisotropy = 8
  return { tex, aspect: c.width / c.height }
}

export function Word({ text, position, quaternion, width, ready = false, fade = [-1, -1, 99, 99], dim = 1 }) {
  const [t, setT] = useState(null)
  const mat = useRef(), mesh = useRef()
  const n = useMemo(() => new Vector3(0, 0, 1).applyQuaternion(quaternion), [quaternion])
  const tmp = useMemo(() => new Vector3(), [])
  useEffect(() => { let on = true; drawText(text).then(r => on && setT(old => { old?.tex.dispose(); return r })); return () => { on = false } }, [text])
  const drawn = useRef(0)

  useFrame(({ camera }) => {
    // ready once the world has really drawn a couple of frames with this word in it
    if (t && ready && drawn.current < 2 && ++drawn.current === 2) markReady()
    if (!mat.current) return
    const u = input.ps
    const k = fade[0] < 0 ? introT(1.6, 1.05) : ss(fade[0], fade[1], u)
    const out = 1 - ss(fade[2], fade[3], u)
    const d = tmp.copy(camera.position).sub(position).dot(n)
    const near = Math.min(Math.max((d - 1.2) / 3.6, 0), 1)
    mat.current.opacity = k * out * near * near
    mesh.current.visible = mat.current.opacity > 0.002
  })

  if (!t) return null
  return (
    <mesh ref={mesh} position={position} quaternion={quaternion} scale={[width, width / t.aspect, 1]}>
      <planeGeometry />
      <meshBasicMaterial ref={mat} map={t.tex} color={[0.86 * dim, 0.855 * dim, 0.83 * dim]} transparent opacity={0} toneMapped={false} depthWrite={false} />
    </mesh>
  )
}
