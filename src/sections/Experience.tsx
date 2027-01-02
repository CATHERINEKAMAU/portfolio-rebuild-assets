import { Arrow, Piece } from '../components/Media'
import { Flower, Ring, Spiral } from '../components/Motifs'
import { Lines, Reveal } from '../components/Reveal'
import { roles } from '../content/site'

const motif = [
  <Spiral key="0" color="var(--rose)" />,
  <span key="1" className="umbrella" aria-hidden="true"><i /><i /><i /></span>,
  <span key="2" className="duo" aria-hidden="true"><Flower color="var(--berry)" /><Flower color="var(--ivory)" /></span>,
]
const tilt = [0, 1.2, -1]

export function Experience() {
  return (
    <section id="experience" className="exp">
      <Ring className="exp-ring drift" color="var(--coral)" />
      <div className="wrap">
        <Lines className="display" lines={['Where I’ve', 'worked']} />
        <div className="exp-grid">
          {roles.map((r, i) => (
            <Reveal key={r.org} className={`panel p${i}`} rotate={tilt[i]}>
              <article>
                <span className="panel-motif">{motif[i]}</span>
                <header>
                  <h3>{r.org}</h3>
                  <p className="panel-kind">{r.kind}</p>
                </header>
                <p className="panel-role">{r.role}</p>
                {(r.employer || r.dates) && <p className="panel-meta">{r.employer && <span>{r.employer}</span>}{r.dates && <span className="mono">{r.dates}</span>}</p>}
                <ul>{r.points.map((p) => <li key={p}>{p}</li>)}</ul>
                {r.link && <a className="text-link" href={r.link.href}>{r.link.label} <Arrow /></a>}
              </article>
            </Reveal>
          ))}
        </div>

        <div className="certs">
          <div>
            <h3>Certifications</h3>
            <p>HubSpot Academy: Digital Marketing, Content Marketing, Social Media Marketing and Inbound Marketing.</p>
          </div>
          <Piece id="cert-inbound" set={['cert-inbound', 'cert-content']} sizes="320px" />
          <Piece id="cert-content" set={['cert-inbound', 'cert-content']} sizes="320px" />
        </div>
      </div>
    </section>
  )
}
