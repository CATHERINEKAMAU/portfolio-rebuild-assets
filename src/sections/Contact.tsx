import { useRef, useState, type FormEvent } from 'react'
import { Arrow, Title } from '../components/Bits'
import { contact, cvFile, formEndpoint } from '../content/site'

const topics = ['Social media', 'Graphic design', 'Branding', 'Writing', 'A job', 'Something else']
type Errors = { name?: string; message?: string; email?: string }

type Pass = { name: string; topic: string; done: boolean }

function ContactForm({ onPass }: { onPass: (p: Pass) => void }) {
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

  const show = (done = false) => { const v = read(); onPass({ name: v.name, topic: v.topic, done }) }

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
      show(true)
      return
    }
    setState('sending')
    try {
      const r = await fetch(formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ name: v.name, email: v.email, topic: v.topic, message: v.message, _subject: subject }) })
      if (!r.ok) throw new Error(String(r.status))
      show(true)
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
    <form ref={form} className="form" onSubmit={submit} onInput={() => show()} noValidate>
      <div><label className="field" htmlFor="f-name">Your name</label><input {...field('name')} autoComplete="name" />{err('name')}</div>
      <div><label className="field" htmlFor="f-email">Your email</label><input {...field('email')} type="email" autoComplete="email" />{err('email')}</div>
      <fieldset className="wide"><legend>What do you need?</legend>
        <div className="chips">{topics.map((t, i) => <label key={t}><input type="radio" name="topic" value={t} defaultChecked={!i} /><span>{t}</span></label>)}</div>
      </fieldset>
      <div className="wide"><label className="field" htmlFor="f-message">Tell me about it</label><textarea {...field('message')} rows={4} />{err('message')}</div>
      <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="wide form-end">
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

const Icon = ({ d }: { d: string }) => <svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>
const mailIcon = 'M3 5.500h18v13H3zM3.500 6l8.500 7 8.500-7', inIcon = 'M3.500 3.500h17v17h-17zM8 10.500V17M8 7.200v.1M12 17v-6.500M12 13.500c0-4 4.500-4 4.500-.5v4', upIcon = 'M12 19V5M6 11l6-6 6 6'

export function Contact() {
  const [pass, setPass] = useState<Pass>({ name: '', topic: topics[0], done: false })
  return (
    <section id="contact" data-nav="contact" className="contact">
      <div className="wrap">
        <div className="talk">
          <Title>Let’s talk</Title>
          <p>Have a project, a role or half an idea? Tell me about it.</p>
          <a href={`mailto:${contact.email}`}><Icon d={mailIcon} />{contact.email}</a>
          <a href={contact.linkedin.url} target="_blank" rel="noreferrer"><Icon d={inIcon} />Connect on LinkedIn</a>
          {/* Fills in as the visitor types */}
          <div className={`pass${pass.done ? ' done' : ''}`} aria-hidden="true">
            <i className="pass-slot" />
            <b>Visitor</b>
            <strong>{pass.name || 'Your name here'}</strong>
            <span>Here about <em>{pass.topic.toLowerCase()}</em></span>
            <svg viewBox="0 0 120 120" className="stamp"><circle cx="60" cy="60" r="54" /><text x="60" y="71" textAnchor="middle">Hello!</text></svg>
          </div>
        </div>
        <ContactForm onPass={setPass} />
      </div>
    </section>
  )
}

/** The ID card from the top of the page, off for a walk with a phone in hand. */
const Walker = () => (
  <svg className="walker" viewBox="0 0 150 190" aria-hidden="true">
    <g className="leg back"><path d="M66 112L54 146l-14 22" /><path className="shoe" d="M44 160l-20 6c-3 6 0 9 4 10l18-4z" /></g>
    <g className="leg front"><path d="M86 112l8 32 2 28" /><path className="shoe" d="M90 166h12l18 8c3 4 1 8-2 8H90z" /></g>
    <g className="body">
      <path className="arm" d="M44 66C26 76 22 90 30 104" />
      <path d="M62 2l14 24L90 2" fill="none" stroke="#F07855" strokeWidth="9" />
      <rect x="40" y="22" width="72" height="96" rx="9" fill="#FAF7F3" stroke="#702B46" strokeWidth="3" />
      <rect x="66" y="29" width="20" height="5" rx="2.500" fill="#702B46" />
      <rect x="50" y="42" width="52" height="42" rx="6" fill="#F07855" />
      <circle cx="67" cy="59" r="4" fill="#34334F" /><circle cx="87" cy="59" r="4" fill="#34334F" /><path d="M68 70q9 8 18 0" fill="none" stroke="#34334F" strokeWidth="3.500" strokeLinecap="round" />
      <path d="M50 94h38M50 104h24" stroke="#702B46" strokeWidth="4" strokeLinecap="round" />
      <path className="arm" d="M110 72c12 10 18 8 24-6" /><rect x="127" y="38" width="17" height="30" rx="4" fill="#34334F" /><rect x="130" y="42" width="11" height="20" rx="1.500" fill="#F8DDE3" />
    </g>
  </svg>
)

export function Footer() {
  return (
    <footer className="foot">
      <div className="walk"><Walker /></div>
      <div className="wrap">
        <p className="thanks">Thank you for stopping by<i>.</i></p>
        <div className="foot-row">
          <span>© 2027 Catherine Kamau</span>
          <nav aria-label="Footer"><a href="#work">Work</a><a href="#about">About</a><a href={cvFile} download>Download CV</a></nav>
          <div className="foot-icons">
            <a href={contact.linkedin.url} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon d={inIcon} /></a>
            <a href={`mailto:${contact.email}`} aria-label="Email"><Icon d={mailIcon} /></a>
            <a className="up" href="#home" aria-label="Back to top"><Icon d={upIcon} /></a>
          </div>
        </div>
      </div>
    </footer>
  )
}
