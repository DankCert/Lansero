import { useEffect, useState } from 'react'
import { input, markReady } from '../engine/input.js'

/* the name and a thin yellow line until the world has drawn its first frame; if the
   world can't start, it lifts anyway so the page is never stuck behind it */
export function Loader() {
  const [state, setState] = useState('load')
  useEffect(() => {
    let raf, t
    const t0 = performance.now()
    const tick = () => {
      if (!input.ready && performance.now() - t0 > 7000) markReady()
      if (input.ready) {
        setState('done')
        document.documentElement.classList.add('is-ready')
        t = setTimeout(() => setState('gone'), 1300)
        return
      }
      raf = requestAnimationFrame(tick)
    }
    tick()
    return () => { cancelAnimationFrame(raf); clearTimeout(t) }
  }, [])
  if (state === 'gone') return null
  return (
    <div className={'loader ' + state} aria-hidden="true">
      <div className="loader-in">
        <span className="loader-word">Lansero</span>
        <span className="loader-line"><i /></span>
      </div>
    </div>
  )
}
