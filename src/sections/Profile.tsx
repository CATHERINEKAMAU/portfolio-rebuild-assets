import { useState } from 'react'
import { Pills, Reveal, Sparkle, Title } from '../components/Bits'
import { areas, certificates, contact, portrait, process, roles, tools } from '../content/site'

export function Process() {
  return (
    <section id="process" data-nav="process" className="process">
      <div className="wrap">
        <Title>How I approach the work</Title>
        <ol>{process.map((p, i) => <li key={p.word}><Reveal delay={i * 0.08}><span aria-hidden="true">{i + 1}</span><h3>{p.word}</h3><p>{p.text}</p></Reveal></li>)}</ol>
      </div>
    </section>
  )
}

export function About() {
  return (
    <section id="about" data-nav="about" className="about">
      <div className="wrap">
        <div className="hello">
          <Reveal className="hello-pic"><img src={portrait} alt="Catherine Kamau" width="298" height="359" loading="lazy" /></Reveal>
          <div>
            <Title sparkle>A little about Catherine</Title>
            <Reveal>
              <p>I’m a Business Information Technology graduate from JKUAT with an interest in digital marketing, social media and graphic design. I’ve worked across different business environments, on content, digital communication, documentation and creative work.</p>
              <p>I enjoy the practical side of bringing ideas together: planning content, designing graphics and finding ways to communicate information clearly. Outside work, I’m interested in netball, art and writing.</p>
            </Reveal>
          </div>
          <Reveal className="edu">
            <h3>Education</h3>
            <p><b>Bachelor of Business Information Technology</b></p>
            <p>Second Class Honours, Upper Division</p>
            <p>Jomo Kenyatta University of Agriculture and Technology</p>
            <p>Graduated November 2024</p>
          </Reveal>
        </div>
        <div className="skills">
          <div>
            <Title>Skills</Title>
            <Reveal><Pills items={areas} /></Reveal>
            <Title>Tools</Title>
            <Reveal className="stack">
              {tools.map((t) => <div key={t.group}><h3>{t.group}</h3><ul>{t.items.map((it) => <li key={it.name}><span><img src={`./logos/${it.logo}.svg`} alt="" width="30" height="30" loading="lazy" /></span>{it.name}</li>)}</ul></div>)}
            </Reveal>
          </div>
          <div>
            <Title>Certificates</Title>
            <ul className="certs">{certificates.map((c, i) => <li key={c}><Reveal delay={i * 0.06}><img src="./logos/hubspot.svg" alt="" width="30" height="30" loading="lazy" /><span><b>{c}</b>HubSpot Academy</span></Reveal></li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Experience() {
  return (
    <section id="experience" data-nav="experience" className="exp glow">
      <div className="wrap">
        <Title>Where I’ve worked</Title>
        <div className="roles">
          {roles.map((r, i) => (
            <Reveal key={r.org} delay={i * 0.08}>
              <article>
                <header><h3>{r.org}</h3>{r.dates && <time>{r.dates}</time>}</header>
                <p className="org">{[r.employer, r.kind].filter(Boolean).join(', ')}</p>
                <p className="what">{r.role}</p>
                <ul>{r.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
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
        <Sparkle />
        <Title end="?">Have a project in mind</Title>
        <Reveal><p>I’d be happy to connect, talk about creative work or explore opportunities to work together.</p></Reveal>
        <dl>
          <div><dt>Email</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a> <button type="button" onClick={copy}>{copied ? 'Copied' : 'Copy'}</button></dd></div>
          <div><dt>LinkedIn</dt><dd><a href={contact.linkedin.url} target="_blank" rel="noreferrer">{contact.linkedin.label}</a></dd></div>
          {contact.instagram && <div><dt>Instagram</dt><dd><a href={contact.instagram.url} target="_blank" rel="noreferrer">{contact.instagram.label}</a></dd></div>}
          <div><dt>Location</dt><dd>{contact.location}</dd></div>
        </dl>
        <div className="sign"><b>Catherine Kamau</b><span>Social Media · Digital Marketing · Graphic Design</span><span>© 2027 Catherine Kamau. All rights reserved.</span></div>
      </div>
    </footer>
  )
}
