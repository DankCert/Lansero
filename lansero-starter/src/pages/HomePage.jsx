/* The home page: the 3D world and the text over it. The text is prerendered for search
   and for a fast first paint; the world is loaded in the browser and fades in behind. */
import { lazy, Suspense, useEffect, useState } from 'react'
import useSeo from '../useSeo'
import { useLang } from '../i18n'
import { Overlay } from '../studio/site/Overlay.jsx'
import { Loader } from '../studio/site/Loader.jsx'
import { markReady } from '../studio/engine/input.js'

const HomeWorld = lazy(() => import('../studio/HomeWorld.jsx'))

// / is Swedish and /en is English; the SV / EN switch moves between them and keeps your place
export default function HomePage() {
  const { lang, to } = useLang()
  useSeo(to('/'))
  const [world, setWorld] = useState(false)
  useEffect(() => {
    let gl = null
    try { const c = document.createElement('canvas'); gl = c.getContext('webgl2') || c.getContext('webgl') } catch (e) {}
    if (gl) setWorld(true)
    else markReady()
  }, [])
  return (
    <div className="home">
      {world && <Suspense fallback={null}><HomeWorld lang={lang} /></Suspense>}
      <Overlay lang={lang} />
      <Loader />
    </div>
  )
}
