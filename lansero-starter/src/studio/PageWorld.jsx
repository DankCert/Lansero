/* The world behind the top of every other page: the same glass and dust, standing
   still, with the page's word behind the glass. It stops drawing once scrolled past. */
import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { World } from './engine/World.jsx'
import { DEFAULTS } from './engine/tune.js'
import { pagePath, pageWords } from './site/world.js'

const CFG = { ...DEFAULTS, dust: { ...DEFAULTS.dust, count: 6000 } }

export default function PageWorld({ word }) {
  const box = useRef(null)
  const [mobile] = useState(() => innerWidth < 800)
  const [size, setSize] = useState(null)
  const [live, setLive] = useState(true)
  useEffect(() => {
    const el = box.current
    let w = 0
    const measure = () => { const r = el.getBoundingClientRect(); if (mobile && w === r.width) return; w = r.width; setSize({ w: r.width, h: r.height }) }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { rootMargin: '80px' })
    io.observe(el)
    return () => { ro.disconnect(); io.disconnect() }
  }, [mobile])
  const aspect = size ? size.w / size.h : 1.6
  const path = useMemo(() => pagePath(mobile), [mobile])
  const words = useMemo(() => pageWords(word, path, aspect, mobile), [word, path, aspect, mobile])
  return (
    <div className="page-world" ref={box} aria-hidden="true">
      {size && (
        <Canvas flat frameloop={live ? 'always' : 'never'} dpr={Math.min(devicePixelRatio || 1, mobile ? 2 : 1.6)}
          gl={{ antialias: false, powerPreference: 'high-performance' }}
          camera={{ fov: 35, position: [0, 0, 11], near: 0.1, far: 220 }}>
          <World cfg={CFG} path={path} words={words} tiles={[]} mobile={mobile} />
        </Canvas>
      )}
    </div>
  )
}
