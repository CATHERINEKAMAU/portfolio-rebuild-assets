import { useRef, useState, type FormEvent } from 'react'
import { Arrow, Title } from '../components/Bits'
import { contact, cvFile, formEndpoint, sections } from '../content/site'

const topics = ['Social media', 'Graphic design', 'Branding', 'Writing', 'A job', 'Something else']
type Errors = { name?: string; message?: string; email?: string }

function ContactForm() {
  const form = useRef<HTMLFormElement>(null)
  const [errors, setErrors] = useState<Errors>({})
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'opened' | 'failed'>('idle')
  const [copied, setCopied] = useState(false)

  const read = () => {
    const d = new FormData(form.current!)
    const get = (k: string) => String(d.get(k) ?? '').trim()
    return { name: get('name'), email: get('email'), topic: get('topic'), message: get('message'), trap: get('website') }
  }
  const text = () => { const v = read(); return `${v.message}\n\n${v.name}\n${v.email}` }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const v = read()
    const errs: Errors = {}
    if (!v.name) errs.name = 'Please add your name.'
    if (!v.message) errs.message = 'Please write a short message.'
    if (!/^\S+@\S+\.\S+$/.test(v.email)) errs.email = 'Please add an email address I can reply to.'
    setErrors(errs)
    const first = Object.keys(errs)[0]
    if (first) { form.current!.querySelector<HTMLElement>(`[name=${first}]`)!.focus(); return }
    if (v.trap) return
    const subject = `${v.topic}: message from ${v.name}`
    if (!formEndpoint) {
      location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text())}`
      setState('opened')
      return
    }
    setState('sending')
    try {
      const r = await fetch(formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ name: v.name, email: v.email, topic: v.topic, message: v.message, _subject: subject }) })
      if (!r.ok) throw new Error(String(r.status))
      form.current!.reset()
      setState('sent')
    } catch { setState('failed') }
  }
  const copy = async () => {
    try { await navigator.clipboard.writeText(text()); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch { /* the message is still in the form */ }
  }
  const field = (k: keyof Errors) => ({ name: k, id: `f-${k}`, 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `e-${k}` : undefined, onChange: () => errors[k] && setErrors({ ...errors, [k]: undefined }) })
  const err = (k: keyof Errors) => errors[k] && <span className="err" id={`e-${k}`}>{errors[k]}</span>

  return (
    <form ref={form} className="form" onSubmit={submit} noValidate>
      <p className="wide hi">Hi Catherine,</p>
      <div><label className="field" htmlFor="f-name">My name is</label><input {...field('name')} autoComplete="name" />{err('name')}</div>
      <div><label className="field" htmlFor="f-email">You can reply to me at</label><input {...field('email')} type="email" autoComplete="email" />{err('email')}</div>
      <fieldset className="wide"><legend>I’d like to talk about</legend>
        <div className="chips">{topics.map((t, i) => <label key={t}><input type="radio" name="topic" value={t} defaultChecked={!i} /><span>{t}</span></label>)}</div>
      </fieldset>
      <div className="wide"><label className="field" htmlFor="f-message">Here’s what I have in mind</label><textarea {...field('message')} rows={4} />{err('message')}</div>
      <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="wide form-end">
        <button type="submit" className="btn" disabled={state === 'sending'}>{state === 'sending' ? 'Sending' : formEndpoint ? 'Send message' : 'Continue in email'}{state !== 'sending' && <Arrow />}</button>
        <p role="status">
          {state === 'idle' && !formEndpoint && 'This opens your email app with the message filled in.'}
          {state === 'sent' && 'Thank you, your message has been sent.'}
          {(state === 'opened' || state === 'failed') && <>{state === 'opened' ? 'Your email app should be open with the message ready to send. If it isn’t, ' : 'That didn’t send. Your message is still here. You can '}
            <button type="button" className="text" onClick={copy}>{copied ? 'copied' : 'copy the message'}</button> and send it to {contact.email}.</>}
        </p>
      </div>
    </form>
  )
}

export function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(contact.email); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch { /* the address is visible as text */ }
  }
  return (
    <section id="contact" data-nav="contact" className="contact">
      <div className="wrap">
        <div className="letter">
          <div className="letter-side">
            <Title end="?">Have a project in mind</Title>
            <p>Tell me about the brand, the idea or the role. A few lines is enough to start.</p>
            <a className="btn pale" href={contact.linkedin.url} target="_blank" rel="noreferrer"><img src="./logos/linkedin.svg" alt="" width="22" height="22" />Connect on LinkedIn</a>
            <p className="mail"><a href={`mailto:${contact.email}`}>{contact.email}</a><button type="button" onClick={copy}>{copied ? 'Copied' : 'Copy'}</button></p>
            {contact.instagram && <p><a href={contact.instagram.url} target="_blank" rel="noreferrer">{contact.instagram.label}</a></p>}
            <p>{contact.location}</p>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  )
}

/* Shapes from the ID-card poster. Each tile makes quarter turns on its own clock, and when pointed at. */
const B = '#702B46', R = '#E9A0B5', O = '#F07855', P = '#F8DDE3', I = '#FAF7F3'
const quarter = 'M0 0A100 100 0 0 1 100 100H0z', leaf = 'M0 0H50A50 50 0 0 1 100 50V100H50A50 50 0 0 1 0 50z', half = 'M0 50A50 50 0 0 1 100 50z', petals = 'M0 0A50 50 0 0 0 50 50A50 50 0 0 0 0 100zM100 0A50 50 0 0 1 50 50A50 50 0 0 1 100 100z'
const ring = 'M50 0A50 50 0 1 1 49.900 0zM50 26A24 24 0 1 0 50.100 26z'
const tiles: [back: string, front: string, d: string][] = [[R, B, quarter], [B, O, leaf], [O, P, half], [P, B, ring], [B, R, petals], [O, I, quarter], [R, O, leaf], [B, P, half], [I, O, petals], [O, B, ring], [P, R, quarter], [B, O, petals]]

export function Footer() {
  return (
    <footer className="foot">
      <div className="tiles" aria-hidden="true">{tiles.map(([b, f, d], i) => <span key={i} style={{ background: b }}><svg viewBox="0 0 100 100" style={{ animationDelay: `${-((i * 5) % 12) * 1.5}s` }}><path d={d} fill={f} fillRule="evenodd" /></svg></span>)}</div>
      <p className="foot-name">Catherine Kamau</p>
      <div className="wrap">
        <div className="foot-row">
          <nav aria-label="Footer">{sections.slice(1).map((s) => <a key={s.id} href={`#${s.id}`}>{s.label}</a>)}</nav>
          <div className="foot-links"><a href={contact.linkedin.url} target="_blank" rel="noreferrer">LinkedIn</a><a href={`mailto:${contact.email}`}>Email</a><a href={cvFile} download>CV</a><a className="up" href="#home">Back to top <Arrow /></a></div>
        </div>
        <p className="copy">© 2027 Catherine Kamau. Nairobi, Kenya.</p>
      </div>
    </footer>
  )
}
