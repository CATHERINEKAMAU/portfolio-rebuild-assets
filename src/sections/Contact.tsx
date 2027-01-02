import { useRef, useState, type CSSProperties, type FormEvent } from 'react'
import { Arrow } from '../components/Bits'
import { Img } from '../components/Media'
import type { MediaId } from '../content/media'
import { contact, cvFile, formEndpoint } from '../content/site'

/** Each topic, with what the avatar says when it is picked. */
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
          <div className="host"><p className="bubble" key={line} aria-live="polite">{line}</p><Avatar /></div>
        </div>
        <ContactForm say={setLine} />
      </div>
    </section>
  )
}

/** Drawn from Catherine's own portrait: bantu-style buns, braids, glasses, striped shirt and lanyard. */
const braids = ['M134 108C112 150 122 190 104 262', 'M142 112C124 160 136 200 120 280', 'M226 108C248 150 238 190 256 262', 'M218 112C236 160 224 200 240 280']
const Avatar = () => (
  <svg className="avatar" viewBox="0 0 360 340" aria-hidden="true">
    <defs>
      <clipPath id="av-shirt"><path d="M92 340c0-54 30-74 62-82h52c32 8 62 28 62 82z" /></clipPath>
      <clipPath id="av-smile"><path d="M155 183q25 9 50 0q-4 25-25 25t-25-25z" /></clipPath>
    </defs>
    <circle cx="180" cy="200" r="160" fill="#F07855" />
    <g className="wave">
      <path d="M284 330C306 308 314 276 312 242" fill="none" stroke="#34334F" strokeWidth="38" strokeLinecap="round" />
      <path d="M297 236h30" stroke="#FAF7F3" strokeWidth="9" strokeLinecap="round" />
      <path d="M299 231c-3-16-2-30 2-38h22c5 10 5 24 2 38z" fill="#7B4A35" />
      <path d="M303 200l-7-29M310 196l-2-34M318 196l4-32M323 202l11-25M301 214l-15-15" fill="none" stroke="#7B4A35" strokeWidth="9.500" strokeLinecap="round" />
    </g>
    <g fill="none" strokeLinecap="round">{braids.map((d) => <g key={d}><path d={d} stroke="#2B1B20" strokeWidth="15" /><path d={d} stroke="#5d3c42" strokeWidth="9" strokeDasharray="1 10" /></g>)}</g>
    <path d="M158 200h44v56q-22 26-44 0z" fill="#623827" />
    <g clipPath="url(#av-shirt)"><path d="M80 250h200v90H80z" fill="#FAF7F3" /><path d="M80 284h200M80 322h200" stroke="#E9A0B5" strokeWidth="19" /></g>
    <path d="M158 246q22 26 44 0l10 12-32 34-32-34z" fill="#623827" />
    <path d="M157 244l-20 18 24 32 19-18zM203 244l20 18-24 32-19-18z" fill="#fff" stroke="#E9A0B5" strokeWidth="1.500" strokeLinejoin="round" />
    <path d="M133 260c-46 10-74 32-76 80h66c2-26 4-52 10-80zM227 260c46 10 74 32 76 80h-66c-2-26-4-52-10-80z" fill="#34334F" />
    <path d="M133 262l-22 26 18 12-7 40M227 262l22 26-18 12 7 40" fill="none" stroke="#6a6992" strokeWidth="2.500" strokeLinejoin="round" />
    <path d="M140 268l34 72M220 268l-34 72" stroke="#702B46" strokeWidth="9" />
    <path d="M122 128a7 9 0 1 0 8 26M238 128a7 9 0 1 1-8 26" fill="#6b3f2c" />
    <path d="M126 122c0-46 24-66 54-66s54 20 54 66c0 62-22 102-54 102s-54-40-54-102z" fill="#7B4A35" />
    <path d="M124 138c-8-62 18-92 56-92s64 30 56 92c-6-34-20-54-56-56-36 2-50 22-56 56z" fill="#2B1B20" />
    <path d="M180 47v34M163 49q-4 18-12 38M197 49q4 18 12 38M147 57q-8 18-13 44M213 57q8 18 13 44" fill="none" stroke="#5d3c42" strokeWidth="1.800" />
    {[132, 228].map((x) => <g key={x}><circle cx={x} cy="48" r="25" fill="#2B1B20" /><path d={`M${x - 16} 52q4-20 20-18t10 18-16 9-4-14`} fill="none" stroke="#5d3c42" strokeWidth="3.500" strokeLinecap="round" /></g>)}
    <path d="M145 116q12-8 24-2M191 114q12-6 24 2" fill="none" stroke="#2B1B20" strokeWidth="4.500" strokeLinecap="round" />
    <g className="blink"><ellipse cx="157" cy="137" rx="5.500" ry="6.500" fill="#1e1216" /><ellipse cx="203" cy="137" rx="5.500" ry="6.500" fill="#1e1216" /><circle cx="159" cy="134.500" r="1.800" fill="#fff" /><circle cx="205" cy="134.500" r="1.800" fill="#fff" /></g>
    <g fill="rgb(255 255 255 / .16)" stroke="#F6E3C8" strokeWidth="3.500"><path d="M137 124q20-5 38 0 2 30-18 31-19 0-20-31zM185 124q18-5 38 0-1 31-20 31-20-1-18-31z" /><path d="M175 128q5-4 10 0M137 127l-11-2M223 127l11-2" fill="none" /></g>
    <path d="M172 166q8 7 16 0" fill="none" stroke="#5a3222" strokeWidth="3.500" strokeLinecap="round" />
    <g clipPath="url(#av-smile)"><path d="M150 178h60v34h-60z" fill="#7d2738" /><path d="M150 178h60v15q-30 8-60 0z" fill="#fff" /></g>
    <path d="M153 182q27 10 54 0" fill="none" stroke="#5a2a28" strokeWidth="3" strokeLinecap="round" />
    <circle cx="124" cy="160" r="3.500" fill="#F6E3C8" /><circle cx="236" cy="160" r="3.500" fill="#F6E3C8" />
  </svg>
)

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
