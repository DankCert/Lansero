/* The 3D world of the home page. Loaded only in the browser, after the page's text is
   on screen, so the prerendered page stays light and readable without it. */
import { useEffect, useMemo, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { PerformanceMonitor } from '@react-three/drei'
import { Leva } from 'leva'
import { World } from './engine/World.jsx'
import { useTune, TUNE } from './engine/tune.js'
import { buildPath, buildContent } from './site/world.js'
import { COPY } from './site/copy.js'

export default function HomeWorld({ lang }) {
  const cfg = useTune()
  const [mobile] = useState(() => innerWidth < 800)
  const [aspect, setAspect] = useState(() => innerWidth / innerHeight)
  const [dpr, setDpr] = useState(() => Math.min(devicePixelRatio || 1, mobile ? 2 : 1.75))
  useEffect(() => {
    let w = innerWidth
    // on a phone the address bar changes the height while scrolling; only a new width rebuilds
    const r = () => { if (mobile && innerWidth === w) return; w = innerWidth; setAspect(innerWidth / innerHeight) }
    addEventListener('resize', r)
    return () => removeEventListener('resize', r)
  }, [mobile])
  const path = useMemo(() => buildPath(mobile), [mobile])
  const content = useMemo(() => buildContent(path, aspect, mobile), [path, aspect, mobile])
  const words = useMemo(() => content.words.map(w => ({ ...w, text: w.text || COPY[lang][w.textKey] })), [content, lang])
  return (
    <>
      <Canvas className="world" flat dpr={dpr} gl={{ antialias: false, powerPreference: 'high-performance' }}
        camera={{ fov: 35, position: [0, 0, 11], near: 0.1, far: 220 }}>
        <PerformanceMonitor onDecline={() => setDpr(d => Math.max(1.25, +(d - 0.25).toFixed(2)))} />
        <World cfg={cfg} path={path} words={words} tiles={content.tiles} mobile={mobile} />
      </Canvas>
      <Leva hidden={!TUNE} titleBar={{ title: 'Lansero · reglage' }} theme={{ colors: { accent1: '#F4DA40', accent2: '#F7E68A', accent3: '#F4DA40' } }} />
    </>
  )
}
