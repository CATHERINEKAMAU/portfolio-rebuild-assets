import { useRef, useState, type CSSProperties, type FormEvent } from 'react'
import { Arrow } from '../components/Bits'
import { Img } from '../components/Media'
import type { MediaId } from '../content/media'
import { contact, cvFile, formEndpoint, portrait } from '../content/site'

/** Each topic, with what Catherine’s speech bubble says when it is picked. */
const topics: [name: string, reply: string][] = [
  ['Social media', 'Lovely! Which platforms are you on, and who do you want to reach?'],
  ['Graphic design', 'Yes please! What is it for, and where will people see it?'],
  ['Branding', 'My favourite! Tell me what the brand stands for.'],
  ['Writing', 'Happy to! Who is reading, and what should they remember?'],
  ['A job', 'Thank you! Tell me about the role and the team.'],
  ['Something else', 'I’m curious! Tell me everything.'],
]
type Errors = { name?: string; message?: string; email?: string }

function ContactForm({ say }: { say: (text: string) => void }) {
  const form = useRef<HTMLFormElement>(null)
  const [errors, setErrors] = useState<Errors>({})
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'opened' | 'failed'>('idle')
  const [copied, setCopied] = useState(false)

  const read = () => {
    const d = new FormData(form.current!)
    const get = (k: string) => String(d.get(k) ?? '').trim()
    return { name: get('name'), email: get('email'), topic: get('topic') || 'Hello', message: get('message'), trap: get('website') }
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
      say(`Thank you, ${v.name.split(' ')[0]}! I’ll look out for your email.`)
      return
    }
    setState('sending')
    try {
      const r = await fetch(formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ name: v.name, email: v.email, topic: v.topic, message: v.message, _subject: subject }) })
      if (!r.ok) throw new Error(String(r.status))
      form.current!.reset()
      setState('sent')
      say(`Thank you, ${v.name.split(' ')[0]}! I’ve got your message.`)
    } catch { setState('failed') }
  }
  const copy = async () => {
    try { await navigator.clipboard.writeText(text()); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch { /* the message is still in the form */ }
  }
  const field = (k: keyof Errors) => ({ name: k, id: `f-${k}`, 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `e-${k}` : undefined, onChange: () => errors[k] && setErrors({ ...errors, [k]: undefined }) })
  const err = (k: keyof Errors) => errors[k] && <span className="err" id={`e-${k}`}>{errors[k]}</span>

  return (
    <form ref={form} className="form" onSubmit={submit} noValidate>
      <fieldset><legend>What can I help you with?</legend>
        <div className="chips">{topics.map(([t, reply]) => <label key={t}><input type="radio" name="topic" value={t} onChange={() => say(reply)} /><span>{t}</span></label>)}</div>
      </fieldset>
      <div className="pair"><div><label className="field" htmlFor="f-name">Name</label><input {...field('name')} autoComplete="name" placeholder="Your full name" />{err('name')}</div>
      <div><label className="field" htmlFor="f-email">Email</label><input {...field('email')} type="email" autoComplete="email" placeholder="you@example.com" />{err('email')}</div></div>
      <div><label className="field" htmlFor="f-message">Message</label><textarea {...field('message')} rows={3} placeholder="Tell me a little about it" />{err('message')}</div>
      <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="form-end">
        <button type="submit" className="btn send" disabled={state === 'sending'}>{state === 'sending' ? 'Sending' : formEndpoint ? 'Send message' : 'Continue in email'}{state !== 'sending' && <Arrow />}</button>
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
  const [line, setLine] = useState('Hi, I’m Catherine! What are you working on?')
  return (
    <section id="contact" data-nav="contact" className="contact">
      <div className="wrap">
        <div className="meet">
          <h2>Let’s talk about your idea<i>.</i></h2>
          <div className="host"><p className="bubble" key={line} aria-live="polite">{line}</p><img className="face" src={portrait} width="298" height="359" alt="Catherine Kamau" loading="lazy" draggable={false} /></div>
        </div>
        <ContactForm say={setLine} />
      </div>
    </section>
  )
}

const explore = [['work', 'Selected work'], ['process', 'Process'], ['about', 'About'], ['experience', 'Experience']]
/** Real pieces from the page, tucked into the footer like cards in a pocket. */
const fan: MediaId[] = ['maestro-tip', 'cc-santa', 'maestro-madaraka', 'cc-gameday2', 'maestro-valentines', 'cc-christmas', 'maestro-checklist']

export function Footer() {
  return (
    <footer className="foot">
      <a className="fan" href="#showcase" aria-label="See the graphic showcase">
        {fan.map((id, i) => <span key={id} style={{ '--i': i - (fan.length - 1) / 2 } as CSSProperties}><Img id={id} alt="" sizes="170px" /></span>)}
      </a>
      <div className="pocket glow">
        <div className="wrap">
          <div className="foot-top">
            <div><p className="foot-line">Got something worth sharing?{' '}<br />Let’s make people stop for it.</p><a className="btn pale" href="#contact">Start a project <Arrow /></a></div>
            <nav aria-label="Footer">
              <div>{explore.map(([id, n]) => <a key={id} href={`#${id}`}>{n}</a>)}</div>
              <div><a href={`mailto:${contact.email}`}>{contact.email}</a><a href={contact.linkedin.url} target="_blank" rel="noreferrer">LinkedIn</a><a href={cvFile} download>Download CV</a><span>{contact.location}</span></div>
            </nav>
          </div>
          <div className="foot-end"><span>© 2027 Catherine Kamau</span><a href="#home">Back to top</a></div>
        </div>
      </div>
    </footer>
  )
}
