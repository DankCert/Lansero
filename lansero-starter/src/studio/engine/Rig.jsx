/* Moves the camera through the world: the scroll position u runs 0..stops, and each
   whole number is a stop. A path gives either orbit(u) or legs with curves. */
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Vector3 } from 'three'
import { input, introT } from './input.js'

const UP = new Vector3(0, 1, 0)

export function legAt(legs, u) {
  const i = Math.min(Math.max(Math.floor(u), 0), legs.length - 1)
  return { leg: legs[i], i, t: Math.min(Math.max(u - i, 0), 1) }
}

export function Rig({ cfg, world, mobile }) {
  const cam = useMemo(() => new Vector3(), []), look = useMemo(() => new Vector3(), []), fwd = useMemo(() => new Vector3(), []), off = useMemo(() => new Vector3(), [])
  const sw = useRef({ x: 0, y: 0 })
  useFrame(({ camera, scene }, dt) => {
    input.ps += (input.p - input.ps) * (1 - Math.exp(-dt * 4.5))
    if (world.orbit) world.orbit(input.ps, camera.aspect, mobile, cam, look)
    else {
      const { leg, t } = legAt(world.legs, input.ps)
      leg.camera.getPoint(t, cam)
      ;(mobile && leg.targetMobile ? leg.targetMobile : leg.target).getPoint(t, look)
    }
    const ik = 1 - introT(world.intro.seconds)
    if (ik > 0) {
      // the way in: from further back, a little higher and turned around the glass
      off.subVectors(cam, look)
      const len = off.length() || 1
      off.applyAxisAngle(UP, (world.intro.turn || 0) * ik).multiplyScalar((len + world.intro.back * ik) / len)
      cam.copy(look).add(off)
      cam.y += (world.intro.rise || 0) * ik
    }
    const s = sw.current, k = cfg.camera.sway
    s.x += (input.x * k - s.x) * 0.04
    s.y += (input.y * k * 0.6 - s.y) * 0.04
    camera.position.set(cam.x, cam.y, cam.z)
    camera.lookAt(look)
    camera.translateX(s.x)            // sway in the camera's own plane, whichever way it faces
    camera.translateY(s.y)
    if (camera.fov !== cfg.camera.fov) { camera.fov = cfg.camera.fov; camera.updateProjectionMatrix() }
    // the light the glass reflects turns with the camera, so it looks the same at every stop
    camera.getWorldDirection(fwd)
    scene.environmentRotation.set(0, Math.atan2(-fwd.x, -fwd.z), 0)
  })
  return null
}
