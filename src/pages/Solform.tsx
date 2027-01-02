import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Piece } from '../components/Media'
import { Parallax } from '../components/Motifs'
import { NextProject } from '../components/NextProject'
import { Lines, Reveal } from '../components/Reveal'
import type { MediaId } from '../content/media'
import { captions, palette, pillars, voice, weeks } from '../content/solform'

const all: MediaId[] = ['sol-styleboard', 'sol-identity', 'sol-palette', 'sol-community', 'sol-mens', 'sol-unisex', 'sol-showup', 'sol-checklist', 'sol-calendar', 'sol-planner']

function Tabs({ id, label, names, children }: { id: string; label: string; names: string[]; children: (i: number) => ReactNode }) {
  const [i, setI] = useState(0)
  const list = useRef<HTMLDivElement>(null)
  const key = (e: KeyboardEvent) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!d) return
    e.preventDefault()
    const n = (i + d + names.length) % names.length
    setI(n)
    ;(list.current?.children[n] as HTMLElement).focus()
  }
  return (
    <div className="tabs">
      <div role="tablist" aria-label={label} ref={list} onKeyDown={key}>
        {names.map((n, k) => (
          <button key={n} type="button" role="tab" id={`${id}-t${k}`} aria-controls={`${id}-p`} aria-selected={k === i} tabIndex={k === i ? 0 : -1} onClick={() => setI(k)}>{n}</button>
        ))}
      </div>
      <motion.div key={i} role="tabpanel" id={`${id}-p`} aria-labelledby={`${id}-t${i}`} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>{children(i)}</motion.div>
    </div>
  )
}

export function Solform() {
  return (
    <>
      <section className="sf-hero">
        <motion.span className="sf-sun" aria-hidden="true" initial={{ y: '60%' }} animate={{ y: '0%' }} transition={{ duration: 1.8, delay: 0.4, ease: [0.2, 0.7, 0.2, 1] }} />
        <div className="wrap">
          <p className="case-tags">Brand Identity | Graphic Design | Creative Development</p>
          <Lines as="h1" now delay={0.4} className="display" lines={['Solform']} />
          <div className="sf-hero-row">
            <p className="sf-tagline">From a name to a complete brand identity.</p>
            <p className="sf-spec">Speculative brand project. Solform is a fictional fitness and wellness brand, created for this portfolio.</p>
          </div>
        </div>
      </section>

      <section className="sf-intro">
        <div className="wrap">
          <Reveal><p className="lead">SOLFORM is a brand identity project exploring how a visual identity comes together, from its core elements to the way it appears across different applications.</p></Reveal>
          <Reveal delay={0.1} className="sf-name">
            <p><b>Sol</b> evokes the sun: warmth, energy, a new day starting.</p>
            <p><b>Form</b> signals movement, discipline and shape.</p>
          </Reveal>
        </div>
        <Reveal className="wrap sf-board" y={70}><Piece id="sol-styleboard" set={all} sizes="92vw" /></Reveal>
      </section>

      <section className="sf-palette" aria-label="Colour palette">
        {palette.map((c) => (
          <div key={c.name} style={{ background: c.hex, color: c.ink }}><b>{c.name}</b><span className="mono">{c.hex}</span></div>
        ))}
      </section>

      <section className="sf-identity">
        <div className="wrap">
          <Reveal className="sf-id-a"><Piece id="sol-identity" set={all} sizes="(max-width:800px) 92vw, 58vw" caption={<><b>Logo variations and typography</b>Full logo, reversed, wordmark and the sun on its own.</>} /></Reveal>
          <Parallax by={40} className="sf-id-b"><Piece id="sol-palette" set={all} sizes="(max-width:800px) 70vw, 30vw" /></Parallax>
          <div className="sf-voice">
            <h2>How it speaks</h2>
            <dl>{voice.map(([t, d], i) => <Reveal key={t} delay={i * 0.06} y={18}><dt>{t}</dt><dd>{d}</dd></Reveal>)}</dl>
          </div>
        </div>
      </section>

      <section className="sf-apps">
        <div className="wrap">
          <Lines className="display" lines={['Worn, posted,', 'pinned up']} />
          <div className="sf-posters">
            <Reveal y={60}><Piece id="sol-mens" set={all} sizes="(max-width:800px) 80vw, 30vw" /></Reveal>
            <Reveal y={110} delay={0.08}><Piece id="sol-community" set={all} sizes="(max-width:800px) 80vw, 30vw" /></Reveal>
            <Reveal y={60} delay={0.16}><Piece id="sol-unisex" set={all} sizes="(max-width:800px) 80vw, 30vw" /></Reveal>
          </div>
        </div>
      </section>

      <section className="sf-content">
        <div className="wrap">
          <div className="sf-c-head">
            <Lines className="display" lines={['Five pillars']} />
            <Reveal><p className="lead">The project also explores how the brand’s identity can translate into a consistent content direction. Every post maps to one of five pillars.</p></Reveal>
          </div>
          <motion.ol className="sf-pillars" initial="off" whileInView="on" viewport={{ once: true, amount: 0.25 }}>
            {pillars.map((p, i) => (
              <motion.li key={p.name} style={{ background: p.bg, '--w': p.pct } as React.CSSProperties}
                variants={{ off: { clipPath: 'inset(100% 0 0 0 round 24px)' }, on: { clipPath: 'inset(0% 0 0 0 round 24px)' } }} transition={{ duration: 0.9, delay: i * 0.09, ease: [0.2, 0.7, 0.2, 1] }}>
                <span className="sf-pct">{p.pct}%</span><b>{p.name}</b><span>{p.text}</span>
              </motion.li>
            ))}
          </motion.ol>

          <div className="sf-plan">
            <div>
              <h2>30-day editorial calendar</h2>
              <Tabs id="wk" label="Calendar week" names={weeks.map((w, i) => `Week ${i + 1}: ${w.name}`)}>
                {(i) => <ol className="sf-week">{weeks[i].posts.map(([d, pillar, idea, format]) => <li key={d}><span className="mono">{d}</span><b>{idea}</b><span>{pillar}, {format}</span></li>)}</ol>}
              </Tabs>
            </div>
            <Reveal className="sf-plan-img"><Piece id="sol-calendar" set={all} sizes="(max-width:800px) 92vw, 44vw" /><Piece id="sol-planner" set={all} sizes="(max-width:800px) 92vw, 40vw" /></Reveal>
          </div>
        </div>
      </section>

      <section className="sf-captions">
        <div className="wrap">
          <Reveal className="sf-showup"><Piece id="sol-showup" set={all} sizes="(max-width:800px) 80vw, 34vw" /></Reveal>
          <div>
            <h2>Sample captions</h2>
            <Tabs id="cap" label="Caption" names={captions.map((c) => c.tab)}>
              {(i) => <div className="sf-cap"><p className="mono">{captions[i].where}</p>{captions[i].lines.map((l) => <p key={l}>{l}</p>)}</div>}
            </Tabs>
          </div>
          <Parallax by={50} className="sf-checklist"><Piece id="sol-checklist" set={all} sizes="260px" caption={<><b>Daily checklist</b>Mind, body, soul.</>} /></Parallax>
        </div>
      </section>

      <section className="sf-manifesto">
        <div className="wrap">
          <Reveal><blockquote>We don’t believe your body is a problem to fix. We believe it’s a home to come back to.</blockquote><p className="lead">From the Solform brand manifesto</p></Reveal>
          <Reveal delay={0.1}><h2>What the project shows</h2><p>An identity is only useful once it has to do something. Taking Solform from a name through to logos, posters, a calendar and captions tested whether the same voice and colours could hold across all of them.</p></Reveal>
        </div>
      </section>
      <NextProject href="#showcase" name="Graphic Showcase" bg="#F07855" ink="#29272B" />
    </>
  )
}
