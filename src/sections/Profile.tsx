import { useLightbox } from '../components/Media'
import { Pills, Reveal, Title } from '../components/Bits'
import { areas, certificates, cvFile, portrait, process, roles, tools } from '../content/site'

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
  const open = useLightbox()
  return (
    <section id="about" data-nav="about" className="about">
      <div className="wrap">
        <div className="hello">
          <Reveal className="hello-pic"><img src={portrait} alt="Catherine Kamau" width="298" height="359" loading="lazy" /></Reveal>
          <div>
            <Title>A little about Catherine</Title>
            <Reveal>
              <p>I studied Business Information Technology at JKUAT and ended up where the technical and the creative meet: social media, marketing and design.</p>
              <p>The part I like most is taking something complicated, like buying land, and making it easy to follow. Outside work I play netball, make art and write.</p>
            </Reveal>
          </div>
          <Reveal className="edu">
            <h3>Education</h3>
            <p><b>Bachelor of Business Information Technology</b></p>
            <p>Second Class Honours, Upper Division</p>
            <p>Jomo Kenyatta University of Agriculture and Technology</p>
            <p>Graduated November 2024</p>
            <div className="doc-links"><button type="button" onClick={() => open(['cv-page'], 0, cvFile)}>View CV</button><a href={cvFile} download>Download CV</a></div>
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
            <ul className="certs">{certificates.map((c, i) => (
              <li key={c.name}><Reveal delay={i * 0.06}>
                <img src="./logos/hubspot.svg" alt="" width="30" height="30" loading="lazy" />
                <span><b>{c.name}</b>HubSpot Academy
                  {c.id && <div className="doc-links"><button type="button" aria-label={`View ${c.name} certificate`} onClick={() => open([c.id!], 0, c.file)}>View</button><a href={c.file} download aria-label={`Download ${c.name} certificate`}>Download</a></div>}
                </span>
              </Reveal></li>
            ))}</ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Experience() {
  const open = useLightbox()
  return (
    <section id="experience" data-nav="experience" className="exp glow">
      <div className="wrap">
        <div className="exp-top"><Title>Where I’ve worked</Title><button type="button" className="btn pale" onClick={() => open(['cv-page'], 0, cvFile)}>See the full CV</button></div>
        <ol className="roles">
          {roles.map((r, i) => (
            <li key={r.org}><Reveal delay={i * 0.08}>
              <p className="when">{r.meta.map((m) => <span key={m}>{m}</span>)}</p>
              <div><h3>{r.org}</h3><p>{r.role}</p></div>
              <ul>{r.did.map((d) => <li key={d}>{d}</li>)}</ul>
            </Reveal></li>
          ))}
        </ol>
      </div>
    </section>
  )
}
