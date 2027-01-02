import { useState } from 'react'
import { HangingCard } from '../components/IdCard'
import { Flower, Ring, Scallop } from '../components/Motifs'
import { Lines, Reveal } from '../components/Reveal'
import { contact } from '../content/site'

/** The opening badge, turned over: its back carries the contact details. */
export function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(contact.email); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch { /* the address is visible as text */ }
  }
  return (
    <section id="contact" className="contact">
      <Scallop color="var(--blush)" />
      <Ring className="contact-ring drift" color="var(--coral)" />
      <div className="wrap contact-grid">
        <div className="contact-say">
          <Lines className="display" lines={['Have a', 'project', 'in mind?']} />
          <Reveal delay={0.1}><p className="lead">I’d be happy to connect, talk about creative work or explore opportunities to work together.</p></Reveal>
        </div>
        <HangingCard className="contact-card">
          <Flower className="badge-flower" color="var(--rose)" />
          <dl>
            <div><dt>Email</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a>
              <button type="button" className="copy" onClick={copy}>{copied ? 'Copied' : 'Copy'}</button></dd></div>
            <div><dt>LinkedIn</dt><dd><a href={contact.linkedin.url} target="_blank" rel="noreferrer">{contact.linkedin.label}</a></dd></div>
            {contact.instagram && <div><dt>Instagram</dt><dd><a href={contact.instagram.url} target="_blank" rel="noreferrer">{contact.instagram.label}</a></dd></div>}
            <div><dt>Location</dt><dd>{contact.location}</dd></div>
          </dl>
        </HangingCard>
      </div>
      <footer className="sign">
        <p className="sign-name">Catherine Kamau</p>
        <div className="wrap sign-row"><p>Social Media · Digital Marketing · Graphic Design</p><p>© 2027 Catherine Kamau. All rights reserved.</p></div>
      </footer>
    </section>
  )
}
