/* The home page: the 3D world and the text over it. The text is prerendered for search
   and for a fast first paint; the world is loaded in the browser and fades in behind. */
import { lazy, Suspense, useEffect, useState } from 'react'
import useSeo from '../useSeo'
import { Overlay } from '../studio/site/Overlay.jsx'
import { Loader } from '../studio/site/Loader.jsx'
import { markReady } from '../studio/engine/input.js'

const HomeWorld = lazy(() => import('../studio/HomeWorld.jsx'))

export default function HomePage() {
  useSeo('/')
  const [lang, setLang] = useState('sv')
  const [world, setWorld] = useState(false)
  useEffect(() => {
    try { const s = localStorage.getItem('lansero-lang'); if (s === 'en') setLang('en') } catch (e) {}
    let gl = null
    try { const c = document.createElement('canvas'); gl = c.getContext('webgl2') || c.getContext('webgl') } catch (e) {}
    if (gl) setWorld(true)
    else markReady()
  }, [])
  useEffect(() => {
    document.documentElement.lang = lang
    try { localStorage.setItem('lansero-lang', lang) } catch (e) {}
    return () => { document.documentElement.lang = 'sv' }
  }, [lang])
  return (
    <div className="home">
      {world && <Suspense fallback={null}><HomeWorld lang={lang} /></Suspense>}
      <Overlay lang={lang} setLang={setLang} />
      <Loader />
    </div>
  )
}
