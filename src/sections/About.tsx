import { Portrait } from '../components/IdCard'
import { Flower, Parallax, Ring, Spiral } from '../components/Motifs'
import { Lines, Reveal } from '../components/Reveal'
import { areas } from '../content/site'

export function About() {
  return (
    <section id="about" className="about">
      <div className="wrap about-grid">
        <Lines className="display about-title" lines={['A little about', <em key="c">Catherine</em>]} />

        <Parallax by={35} className="about-portrait">
          <Ring color="var(--coral)" className="ring-a" />
          <div className="about-photo"><Portrait tag={false} /></div>
          <Flower color="var(--navy)" className="turn" />
        </Parallax>

        <div className="about-bio">
          <Reveal><p className="lead">I’m Catherine Kamau, a Business Information Technology graduate from JKUAT with an interest in digital marketing, social media and graphic design.</p></Reveal>
          <Reveal delay={0.08}><p>I’ve had the opportunity to work across different business environments, taking on responsibilities that have involved content, digital communication, documentation and creative work.</p></Reveal>
          <Reveal delay={0.12}><p>I enjoy the practical side of bringing ideas together: planning content, designing graphics, working on brand presentation and finding ways to communicate information clearly.</p></Reveal>
          <Reveal delay={0.16}><p className="about-out">Outside work, I’m interested in <b>netball</b>, <b>art</b> and <b>writing</b>.</p></Reveal>
        </div>

        <Reveal className="about-edu" rotate={-1.5}>
          <Spiral color="var(--rose)" />
          <h3>Education</h3>
          <p className="edu-deg">Bachelor of Business Information Technology</p>
          <p>Jomo Kenyatta University of Agriculture and Technology</p>
          <p className="mono">Graduated: November 2024</p>
        </Reveal>

        <div className="about-areas">
          <Flower color="var(--rose)" className="areas-flower" />
          <h3>Areas I work in</h3>
          <ul>{areas.map((a, i) => <li key={a} style={{ '--r': `${[-3, 2, -1.5, 3, -2, 1.5][i]}deg` } as React.CSSProperties}>{a}</li>)}</ul>
        </div>
      </div>
    </section>
  )
}
