import { useRef, useState, type FormEvent } from 'react'
import { Arrow } from '../components/Bits'
import { contact, cvFile, formEndpoint } from '../content/site'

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
      <div><label className="field" htmlFor="f-name">Full name</label><input {...field('name')} autoComplete="name" placeholder="Your name" />{err('name')}</div>
      <div><label className="field" htmlFor="f-email">Email address</label><input {...field('email')} type="email" autoComplete="email" placeholder="Your email" />{err('email')}</div>
      <div><label className="field" htmlFor="f-topic">Subject</label><select id="f-topic" name="topic">{topics.map((t) => <option key={t}>{t}</option>)}</select></div>
      <div><label className="field" htmlFor="f-message">Message</label><textarea {...field('message')} rows={5} placeholder="Tell me about the brand, the idea or the role" />{err('message')}</div>
      <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="form-end">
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

/* Shapes from the ID-card poster. Each tile makes quarter turns on its own clock, and when pointed at. */
const B = '#702B46', R = '#E9A0B5', O = '#F07855', P = '#F8DDE3', I = '#FAF7F3'
const quarter = 'M0 0A100 100 0 0 1 100 100H0z', leaf = 'M0 0H50A50 50 0 0 1 100 50V100H50A50 50 0 0 1 0 50z', half = 'M0 50A50 50 0 0 1 100 50z', petals = 'M0 0A50 50 0 0 0 50 50A50 50 0 0 0 0 100zM100 0A50 50 0 0 1 50 50A50 50 0 0 1 100 100z'
const ring = 'M50 0A50 50 0 1 1 49.900 0zM50 26A24 24 0 1 0 50.100 26z'
const tiles: [back: string, front: string, d: string][] = [[R, B, quarter], [B, O, leaf], [O, P, half], [P, B, ring], [B, R, petals], [O, I, quarter], [R, O, leaf], [B, P, half], [I, O, petals], [O, B, ring], [P, R, quarter], [B, O, petals]]

const Icon = ({ d }: { d: string }) => <svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>
const mailIcon = 'M3 5.500h18v13H3zM3.500 6l8.500 7 8.500-7', pinIcon = 'M12 21s7-6.300 7-11.500a7 7 0 0 0-14 0C5 14.700 12 21 12 21zM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z', inIcon = 'M3.500 3.500h17v17h-17zM8 10.500V17M8 7.200v.1M12 17v-6.500M12 13.500c0-4 4.500-4 4.500-.5v4'

export function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(contact.email); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch { /* the address is visible as text */ }
  }
  return (
    <section id="contact" data-nav="contact" className="contact">
      <div className="wrap">
        <h2>Contact me</h2>
        <div className="contact-grid">
          <div className="touch">
            <h3>Get in touch</h3>
            <p>Have a question, a project or a role in mind? I’d love to hear from you.</p>
            <ul>
              <li><Icon d={mailIcon} /><a href={`mailto:${contact.email}`}>{contact.email}</a><button type="button" onClick={copy}>{copied ? 'Copied' : 'Copy'}</button></li>
              <li><Icon d={inIcon} /><a href={contact.linkedin.url} target="_blank" rel="noreferrer">Connect on LinkedIn</a></li>
              <li><Icon d={pinIcon} />{contact.location}</li>
            </ul>
            <div className="tiles" aria-hidden="true">{tiles.map(([b, f, d], i) => <span key={i} style={{ background: b }}><svg viewBox="0 0 100 100" style={{ animationDelay: `${-((i * 5) % 12) * 1.5}s` }}><path d={d} fill={f} fillRule="evenodd" /></svg></span>)}</div>
          </div>
          <div>
            <h3>Send me a message</h3>
            <ContactForm />
          </div>
        </div>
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

const work = [['maestroville', 'Maestroville Estates'], ['court-crystals', 'The Court Crystals'], ['solform', 'Solform'], ['showcase', 'Graphic Showcase']]
const more = [['process', 'My Process'], ['about', 'About'], ['experience', 'Experience'], ['article', 'My article']]

export function Footer() {
  /** Carries the address up to the contact form and puts the cursor on the next empty field. */
  const start = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const typed = String(new FormData(e.currentTarget).get('start') ?? '').trim()
    if (typed) document.querySelector<HTMLInputElement>('#f-email')!.value = typed
    document.getElementById('contact')!.scrollIntoView()
    document.querySelector<HTMLInputElement>('#f-name')!.focus({ preventScroll: true })
  }
  return (
    <footer className="foot">
      <a className="follow" href={contact.linkedin.url} target="_blank" rel="noreferrer"><span>Let’s connect</span><span>LinkedIn <Arrow /></span></a>
      <div className="foot-panel">
        <p className="thanks">Thank you for stopping by.</p>
        <div className="foot-cols">
          <svg className="badge" viewBox="0 0 140 140" role="img" aria-label="CK"><path d="M70 6c12 0 14 13 25 16s21-3 28 7-2 18 1 29 15 12 13 24-14 12-19 22-1 21-12 26-17-5-28-4-17 12-28 7-5-17-13-25-20-7-23-18 9-16 10-27-8-19 0-28 18-1 27-7S58 6 70 6z" /><text x="70" y="76" textAnchor="middle">CK</text><path className="smile" d="M48 90q22 20 44 0" /></svg>
          <div><h3>Based in</h3><p>{contact.location}</p></div>
          <nav aria-label="Work"><h3>Work</h3>{work.map(([id, n]) => <a key={id} href={`#${id}`}>{n}</a>)}</nav>
          <nav aria-label="More"><h3>About me</h3>{more.map(([id, n]) => <a key={id} href={`#${id}`}>{n}</a>)}</nav>
          <div><h3>Let’s talk</h3><p>A project, a role or a question? Email me.</p><a href={`mailto:${contact.email}`}>{contact.email}</a></div>
          <form className="start" onSubmit={start}>
            <label htmlFor="start">Got an idea? Start with your email and I’ll take you to the form.</label>
            <div><input id="start" name="start" type="email" autoComplete="email" placeholder="Email" /><button type="submit" aria-label="Continue to the contact form"><Arrow /></button></div>
          </form>
        </div>
        <div className="path"><Walker /></div>
        <div className="foot-end">
          <span>© 2027 Catherine Kamau</span><a href={cvFile} download>Download CV</a><a href="#home">Back to top</a>
          <span className="social"><a href={contact.linkedin.url} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon d={inIcon} /></a><a href={`mailto:${contact.email}`} aria-label="Email"><Icon d={mailIcon} /></a></span>
        </div>
      </div>
    </footer>
  )
}
