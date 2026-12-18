/* Layout in 3D the way a designer thinks in 2D: for a camera stop, place things at a
   depth D and a screen position fx, fy (-1..1), so every scene adapts to any screen. */
import { Euler, Object3D, Quaternion, Vector3 } from 'three'

const Y = new Vector3(0, 1, 0)
export const FOV = 35

export function frame(C, L, aspect, fov = FOV) {
  const f = L.clone().sub(C).normalize()
  const right = f.clone().cross(Y).normalize()
  const up = right.clone().cross(f).normalize()
  const t = Math.tan((fov * Math.PI) / 360)
  const halfH = D => D * t
  const halfW = D => D * t * aspect
  const at = (D, fx = 0, fy = 0) => C.clone().addScaledVector(f, D)
    .addScaledVector(right, fx * halfW(D)).addScaledVector(up, fy * halfH(D))
  const face = pos => { const o = new Object3D(); o.position.copy(pos); o.up.copy(up); o.lookAt(C); return o.quaternion.clone() }
  return { C, L, f, right, up, halfH, halfW, at, face }
}

/* where something flies in from: deeper in, off to one side, turned away */
export function flight(fr, end, side = -1, depth = 7) {
  const qEnd = fr.face(end)
  const start = end.clone().addScaledVector(fr.f, depth).addScaledVector(fr.right, 2.6 * side).addScaledVector(fr.up, 1.2)
  const qStart = qEnd.clone().multiply(new Quaternion().setFromEuler(new Euler(0.3, 1.0 * side, 0.14 * side)))
  return { start, end, qStart, qEnd }
}
