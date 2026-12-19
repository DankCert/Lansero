/* The Lansero engine's world. A site passes in its path (cameras, glass, strips, dust)
   and its content (words, tiles); the engine plays it as the visitor scrolls. */
import { Environment, Lightformer } from '@react-three/drei'
import { useEffect } from 'react'
import { useThree } from '@react-three/fiber'
import { Backdrop } from './Backdrop.jsx'
import { Dust } from './Dust.jsx'
import { Glass } from './Glass.jsx'
import { Post } from './Post.jsx'
import { Rig } from './Rig.jsx'
import { Strips } from './Strips.jsx'
import { Tiles } from './Tiles.jsx'
import { Word } from './Word.jsx'
import { startInput } from './input.js'
import { TUNE } from './tune.js'

export function World({ cfg, path, words, tiles, mobile, letters = false, children }) {
  useEffect(() => { startInput() }, [])
  const three = useThree()
  useEffect(() => { if (TUNE || location.search.includes('debug')) window.__three = three }, [three])
  const L = cfg.light
  return (
    <>
      <fog attach="fog" args={[cfg.world.background, 6, cfg.world.fog]} />
      <Rig cfg={cfg} world={path} mobile={mobile} />
      <Backdrop cfg={cfg} />
      {/* what the glass reflects: broad, soft sources so highlights stay smooth */}
      <Environment resolution={256} frames={TUNE ? Infinity : 1}>
        <Lightformer form="rect" intensity={L.top} color="#ffffff" scale={[10, 2, 1]} position={[0, 6, 1]} rotation-x={Math.PI / 2} />
        <Lightformer form="rect" intensity={L.yellow * 0.55} color="#F4DA40" scale={[3, 12, 1]} position={[-6, 0, 2]} rotation-y={Math.PI / 2} />
        <Lightformer form="rect" intensity={L.white} color="#FFF6D6" scale={[0.8, 10, 1]} position={[6, 1, 3]} rotation-y={-Math.PI / 2} />
        <Lightformer form="rect" intensity={L.yellow * 0.4} color="#F4DA40" scale={[2.4, 8, 1]} position={[4, -1, -6]} rotation-y={-Math.PI / 4} />
        <Lightformer form="ring" intensity={L.ring} color="#FFF6D6" scale={2.5} position={[-2, 2.5, 8]} />
      </Environment>
      {words.map(w => <Word key={w.id} {...w} />)}
      <Strips cfg={cfg} strips={path.strips} />
      <Dust cfg={cfg} sample={path.sample} mobile={mobile} />
      <Tiles items={tiles} />
      <Glass cfg={cfg} path={path} mobile={mobile} />
      {children}
      <Post cfg={cfg} mobile={mobile} letters={letters} />
    </>
  )
}
