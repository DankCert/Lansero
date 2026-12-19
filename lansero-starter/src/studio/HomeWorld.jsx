/* The 3D world of the home page. Loaded only in the browser, after the page's text is
   on screen, so the prerendered page stays light and readable without it. */
import { useEffect, useMemo, useState } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { HalfFloatType, WebGLRenderTarget } from 'three'
import { PerformanceMonitor } from '@react-three/drei'
import { Leva } from 'leva'
import { World } from './engine/World.jsx'
import { useTune, TUNE } from './engine/tune.js'
import { buildPath, buildContent } from './site/world.js'
import { COPY } from './site/copy.js'

/* Compiles the world's shaders before it draws its first frame. With the browser's parallel
   compile this happens off the page's main thread, so the loading word keeps moving. */
function Warmup({ onDone }) {
  const { gl, scene, camera } = useThree()
  useEffect(() => {
    let alive = true
    const id = setTimeout(() => {
      // compile for the same kind of target the world is really drawn into (the effects' linear
      // buffer, not the screen), or the browser has to compile it all again on the first frame
      const rt = new WebGLRenderTarget(1, 1, { type: HalfFloatType }), prev = gl.getRenderTarget()
      let job = null
      try { gl.setRenderTarget(rt); job = gl.compileAsync ? gl.compileAsync(scene, camera) : null } catch (e) {} finally { gl.setRenderTarget(prev) }
      Promise.resolve(job).catch(() => {}).then(() => { rt.dispose(); if (alive) onDone() })
    }, 0)
    return () => { alive = false; clearTimeout(id) }
  }, [gl, scene, camera, onDone])
  return null
}

export default function HomeWorld({ lang }) {
  const cfg = useTune()
  const [mobile] = useState(() => innerWidth < 800)
  const [aspect, setAspect] = useState(() => innerWidth / innerHeight)
  // a computer renders at twice its pixels (supersampling) and steps down only if the frame rate drops
  const top = mobile ? Math.min(devicePixelRatio || 1, 2) : 2
  const [dpr, setDpr] = useState(top)
  useEffect(() => {
    let w = innerWidth
    // on a phone the address bar changes the height while scrolling; only a new width rebuilds
    const r = () => { if (mobile && innerWidth === w) return; w = innerWidth; setAspect(innerWidth / innerHeight) }
    addEventListener('resize', r)
    return () => removeEventListener('resize', r)
  }, [mobile])
  const [warm, setWarm] = useState(false)
  const onWarm = useMemo(() => () => setWarm(true), [])
  const path = useMemo(() => buildPath(mobile), [mobile])
  const content = useMemo(() => buildContent(path, aspect, mobile), [path, aspect, mobile])
  const words = useMemo(() => content.words.map(w => ({ ...w, text: w.text || COPY[lang][w.textKey] })), [content, lang])
  return (
    <>
      <Canvas className="world" flat dpr={dpr} frameloop={warm ? 'always' : 'never'} gl={{ antialias: false, powerPreference: 'high-performance' }}
        camera={{ fov: 35, position: [0, 0, 11], near: 0.1, far: 220 }}>
        <Warmup onDone={onWarm} />
        <PerformanceMonitor bounds={r => [r * 0.82, r * 0.95]} flipflops={6}
          onDecline={() => setDpr(d => Math.max(1, +(d - 0.25).toFixed(2)))}
          onIncline={() => setDpr(d => Math.min(top, +(d + 0.25).toFixed(2)))} />
        <World cfg={cfg} path={path} words={words} tiles={content.tiles} mobile={mobile} letters />
      </Canvas>
      <Leva hidden={!TUNE} titleBar={{ title: 'Lansero · reglage' }} theme={{ colors: { accent1: '#F4DA40', accent2: '#F7E68A', accent3: '#F4DA40' } }} />
    </>
  )
}
