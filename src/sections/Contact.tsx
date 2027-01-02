import { useRef, useState, type FormEvent } from 'react'
import { Title } from '../components/Bits'
import { contact, formEndpoint } from '../content/site'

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
      <div className="say"><label htmlFor="f-name">Hi Catherine, my name is</label><input {...field('name')} autoComplete="name" placeholder="your name" />{err('name')}</div>
      <fieldset className="say"><legend>and I’d like to talk about</legend>
        <div className="chips">{topics.map((t, i) => <label key={t}><input type="radio" name="topic" value={t} defaultChecked={!i} /><span>{t}</span></label>)}</div>
      </fieldset>
      <div className="say"><label htmlFor="f-message">Here’s what I have in mind:</label><textarea {...field('message')} rows={3} placeholder="a sentence or two is plenty" />{err('message')}</div>
      <div className="say"><label htmlFor="f-email">You can write back to me at</label><input {...field('email')} type="email" autoComplete="email" placeholder="you@email.com" />{err('email')}</div>
      <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="form-end">
        <button type="submit" className="btn" disabled={state === 'sending'}>{state === 'sending' ? 'Sending' : formEndpoint ? 'Send message' : 'Write the email'}</button>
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
    <footer id="contact" data-nav="contact" className="contact">
      <div className="wrap">
        <div className="contact-card">
          <div className="contact-side glow">
            <div>
              <Title end="?">Have a project in mind</Title>
              <p>Tell me what you’re working on, even if it’s only half an idea.</p>
            </div>
            <ul>
              <li><a className="btn in-btn" href={contact.linkedin.url} target="_blank" rel="noreferrer"><img src="./logos/linkedin.svg" alt="" width="24" height="24" />Connect on LinkedIn</a></li>
              {contact.instagram && <li><a href={contact.instagram.url} target="_blank" rel="noreferrer">{contact.instagram.label}</a></li>}
              <li><a href={`mailto:${contact.email}`}>{contact.email}</a> <button type="button" onClick={copy}>{copied ? 'Copied' : 'Copy'}</button></li>
              <li>{contact.location}</li>
            </ul>
          </div>
          <ContactForm />
        </div>
        <div className="sign"><b>Catherine Kamau</b><span>Social media, digital marketing, graphic design</span><span>© 2027 Catherine Kamau. All rights reserved.</span></div>
      </div>
    </footer>
  )
}
