/* Everything about getting in touch, shared by the home page and the other pages:
   lansero.se's details, the icons, the form that mails kontakt@lansero.se through the
   site's /api/contact worker, and the sheet the home page opens it in. */
import { useEffect, useRef, useState } from 'react'
import { input } from '../engine/input.js'

// lansero.se's own details
export const MAIL = 'kontakt@lansero.se', TEL = '073-789 77 74', TEL_HREF = 'tel:+46737897774'
export const DISCORD = 'https://discord.com/users/446277637133041666'
export const WORK_URLS = [
  ['https://zenithesports.eu', 'zenithesports.eu'],
  ['https://xn--rttaln-bua2m.se', 'rättalön.se'],
  ['https://sniperleague.se', 'sniperleague.se'],
  ['https://lansero.se/exempel/gyllene-kupan', 'lansero.se/exempel/gyllene-kupan'],
  ['https://lansero.se/exempel/nordsax', 'lansero.se/exempel/nordsax'],
]

// icons: Phosphor, regular weight
const ICON = {
  menu: 'M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z',
  mail: 'M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48Zm-96,85.15L52.57,64H203.43ZM98.71,128,40,181.81V74.19Zm11.84,10.85,12,11.05a8,8,0,0,0,10.82,0l12-11.05,58,53.15H52.57ZM157.29,128,216,74.18V181.82Z',
  phone: 'M222.37,158.46l-47.11-21.11-.13-.06a16,16,0,0,0-15.17,1.4,8.12,8.12,0,0,0-.75.56L134.87,160c-15.42-7.49-31.34-23.29-38.83-38.51l20.78-24.71c.2-.25.39-.5.57-.77a16,16,0,0,0,1.32-15.06l0-.12L97.54,33.64a16,16,0,0,0-16.62-9.52A56.26,56.26,0,0,0,32,80c0,79.4,64.6,144,144,144a56.26,56.26,0,0,0,55.88-48.92A16,16,0,0,0,222.37,158.46ZM176,208A128.14,128.14,0,0,1,48,80,40.2,40.2,0,0,1,82.87,40a.61.61,0,0,0,0,.12l21,47L83.2,111.86a6.13,6.13,0,0,0-.57.77,16,16,0,0,0-1,15.7c9.06,18.53,27.73,37.06,46.46,46.11a16,16,0,0,0,15.75-1.14,8.44,8.44,0,0,0,.74-.56L168.89,152l47,21.05h0s.08,0,.11,0A40.21,40.21,0,0,1,176,208Z',
  discord: 'M104,140a12,12,0,1,1-12-12A12,12,0,0,1,104,140Zm60-12a12,12,0,1,0,12,12A12,12,0,0,0,164,128Zm74.45,64.9-67,29.71a16.17,16.17,0,0,1-21.71-9.1l-8.11-22q-6.72.45-13.63.46t-13.63-.46l-8.11,22a16.18,16.18,0,0,1-21.71,9.1l-67-29.71a15.93,15.93,0,0,1-9.06-18.51L38,58A16.07,16.07,0,0,1,51,46.14l36.06-5.93a16.22,16.22,0,0,1,18.26,11.88l3.26,12.84Q118.11,64,128,64t19.4.93l3.26-12.84a16.21,16.21,0,0,1,18.26-11.88L205,46.14A16.07,16.07,0,0,1,218,58l29.53,116.38A15.93,15.93,0,0,1,238.45,192.9ZM232,178.28,202.47,62s0,0-.08,0L166.33,56a.17.17,0,0,0-.17,0l-2.83,11.14c5,.94,10,2.06,14.83,3.42A8,8,0,0,1,176,86.31a8.09,8.09,0,0,1-2.16-.3A172.25,172.25,0,0,0,128,80a172.25,172.25,0,0,0-45.84,6,8,8,0,1,1-4.32-15.4c4.82-1.36,9.78-2.48,14.82-3.42L89.83,56s0,0-.12,0h0L53.61,61.93a.17.17,0,0,0-.09,0L24,178.33,91,208a.23.23,0,0,0,.22,0L98,189.72a173.2,173.2,0,0,1-20.14-4.32A8,8,0,0,1,82.16,170,171.85,171.85,0,0,0,128,176a171.85,171.85,0,0,0,45.84-6,8,8,0,0,1,4.32,15.41A173.2,173.2,0,0,1,158,189.72L164.75,208a.22.22,0,0,0,.21,0Z',
  x: 'M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z',
  arrow: 'M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z',
}
export const Icon = ({ n }) => <svg className="ic" viewBox="0 0 256 256" aria-hidden="true"><path d={ICON[n]} fill="currentColor" /></svg>


const EMPTY = { name: '', email: '', phone: '', message: '', website: '' }

export function ContactForm({ f, firstRef, idPrefix = 'c' }) {
  const [form, setForm] = useState(EMPTY)
  const [status, setStatus] = useState('idle')
  const change = e => setForm(v => ({ ...v, [e.target.name]: e.target.value }))
  const submit = async e => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      if (!res.ok) throw new Error('HTTP ' + res.status)
      setForm(EMPTY); setStatus('sent')
    } catch { setStatus('error') }
  }
  const id = n => `${idPrefix}-${n}`
  if (status === 'sent') return <p className="done" role="status">{f.sent}</p>
  return (
    <form className="cform" onSubmit={submit}>
      <div className="hp" aria-hidden="true"><label htmlFor={id('website')}>Lämna tomt</label><input id={id('website')} name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={change} /></div>
      <div className="field"><label htmlFor={id('name')}>{f.name}</label><input ref={firstRef} id={id('name')} name="name" autoComplete="name" required maxLength={100} value={form.name} onChange={change} /></div>
      <div className="field"><label htmlFor={id('email')}>{f.email}</label><input id={id('email')} name="email" type="email" autoComplete="email" required maxLength={200} value={form.email} onChange={change} /></div>
      <div className="field"><label htmlFor={id('phone')}>{f.phone}</label><input id={id('phone')} name="phone" type="tel" autoComplete="tel" maxLength={40} value={form.phone} onChange={change} /></div>
      <div className="field"><label htmlFor={id('message')}>{f.message}</label><textarea id={id('message')} name="message" rows={4} required maxLength={5000} value={form.message} onChange={change} /></div>
      <button className="btn send" type="submit" disabled={status === 'sending'}>{status === 'sending' ? f.sending : f.send}</button>
      {status === 'error' && <p className="err" role="alert">{f.error}</p>}
      <p className="note">{f.note}</p>
    </form>
  )
}

export function Channels({ f }) {
  return (
    <div className="direct">
      <h3>{f.direct}</h3>
      <a className="chan" href={`mailto:${MAIL}`}><Icon n="mail" /><span><small>{f.mail}</small>{MAIL}</span></a>
      <a className="chan" href={TEL_HREF}><Icon n="phone" /><span><small>{f.phoneL}</small>{TEL}</span></a>
      <a className="chan" href={DISCORD} target="_blank" rel="noopener"><Icon n="discord" /><span><small>{f.discord}</small>{f.discordText}</span></a>
    </div>
  )
}

/* "Starta ett projekt" on the home page: the form in a sheet from the right */
export function ContactSheet({ open, onClose, t }) {
  const first = useRef(null)
  const f = t.form
  useEffect(() => {
    if (!open) return
    input.lenis?.stop()
    const id = setTimeout(() => first.current?.focus(), 350)
    const key = e => e.key === 'Escape' && onClose()
    addEventListener('keydown', key)
    return () => { clearTimeout(id); removeEventListener('keydown', key); input.lenis?.start() }
  }, [open, onClose])
  return (
    <>
      <div className={'sheet-bg' + (open ? ' open' : '')} onClick={onClose} aria-hidden="true" />
      <aside className={'sheet' + (open ? ' open' : '')} role="dialog" aria-modal="true" aria-labelledby="sheet-h" data-lenis-prevent inert={!open}>
        <button className="x" onClick={onClose} aria-label={f.close}><Icon n="x" /></button>
        <p className="label">{f.label}</p>
        <h2 id="sheet-h">{f.h2}</h2>
        <p className="intro">{f.intro}</p>
        <ContactForm f={f} firstRef={first} idPrefix="s" />
        <Channels f={f} />
      </aside>
    </>
  )
}
