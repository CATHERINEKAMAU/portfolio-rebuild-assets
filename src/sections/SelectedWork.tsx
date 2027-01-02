import type { ReactNode } from 'react'
import { Arrow, Img } from '../components/Media'
import { Flower, Parallax, Ring } from '../components/Motifs'
import { Lines, Reveal } from '../components/Reveal'

const Label = ({ n, name, tags, cta, children }: { n: string; name: ReactNode; tags: string; cta: string; children?: ReactNode }) => (
  <div className="w-label">
    <span className="w-num" aria-hidden="true">{n}</span>
    <h3>{name}</h3>
    <p className="w-tags">{tags}</p>
    {children}
    <span className="w-cta">{cta} <Arrow /></span>
  </div>
)

export function SelectedWork() {
  return (
    <section id="work" className="work">
      <div className="wrap work-head">
        <Lines className="display" lines={['A few things', <>I’ve <em>worked</em> on</>]} />
        <Reveal className="work-intro" delay={0.15}>
          <p className="lead">Work across brands, content and design.</p>
          <p>A selection of projects I’ve been involved in, from managing social media and creating content to developing brand identities and designing graphics.</p>
        </Reveal>
        <Flower className="work-flower turn" color="var(--coral)" />
      </div>

      {/* 01: a wide billboard with posts pinned over its edge */}
      <Reveal className="wrap">
        <a className="w w-maestro" href="#maestroville">
          <svg className="w-roof" viewBox="0 0 800 300" preserveAspectRatio="none" aria-hidden="true"><path d="M0 290L190 110L300 210L470 50L580 160L780 10" /></svg>
          <Label n="01" name={<>Maestroville<br />Estates</>} tags="Real Estate · Social Media · Digital Marketing" cta="Open case study" />
          <span className="w-pic a"><Img id="maestro-sale" sizes="(max-width:800px) 60vw, 30vw" /></span>
          <span className="w-pic b"><Img id="maestro-madaraka" sizes="(max-width:800px) 45vw, 22vw" /></span>
          <span className="w-pic c"><Img id="maestro-tip" sizes="(max-width:800px) 45vw, 18vw" /></span>
        </a>
      </Reveal>

      <div className="wrap work-pair">
        {/* 02: posts in motion, type running past the frame */}
        <Parallax by={30} className="w-court-col">
          <a className="w w-court" href="#court-crystals">
            <span className="w-big"><Img id="cc-unstoppable" sizes="(max-width:800px) 90vw, 50vw" /></span>
            <span className="w-pic a"><Img id="cc-gameday2" sizes="(max-width:800px) 45vw, 20vw" /></span>
            <span className="w-pic b"><Img id="cc-swipe-5" sizes="(max-width:800px) 40vw, 16vw" /></span>
            <Label n="02" name={<>The Court<br />Crystals</>} tags="Sports · Social Media · Community Engagement" cta="Open case study" />
          </a>
        </Parallax>
        {/* 03: a quiet brand board */}
        <Parallax by={-30} className="w-sol-col">
          <a className="w w-sol" href="#solform">
            <span className="w-sol-posters">
              <span className="w-pic a"><Img id="sol-unisex" sizes="(max-width:800px) 60vw, 24vw" /></span>
              <span className="w-pic b"><Img id="sol-palette" sizes="(max-width:800px) 45vw, 18vw" /></span>
            </span>
            <span className="w-chips" aria-hidden="true">{['#1D9E75', '#9FE1CB', '#EF9F27', '#FAC775', '#2C2C2A'].map((c) => <i key={c} style={{ background: c }} />)}</span>
            <Label n="03" name="Solform" tags="Brand Identity · Graphic Design · Creative Development" cta="Open case study">
              <p className="w-note">Speculative brand project</p>
            </Label>
          </a>
        </Parallax>
      </div>

      {/* 04: a hand of posters that fans out */}
      <a className="w w-show" href="#showcase">
        <Ring className="drift" color="var(--berry)" />
        <span className="fan" aria-hidden="true">
          {(['gs-ikigai', 'gs-weeknd', 'gs-vogue', 'gs-empower', 'gs-joyride', 'gs-cole', 'gs-urban'] as const).map((id, i) => (
            <span key={id} className="fan-card" style={{ '--i': i - 3 } as React.CSSProperties}><Img id={id} alt="" sizes="(max-width:800px) 40vw, 20vw" /></span>
          ))}
        </span>
        <div className="wrap"><Label n="04" name={<>Graphic<br />Showcase</>} tags="Posters · Campaigns · Graphic Design" cta="Step into the gallery" /></div>
      </a>
    </section>
  )
}
