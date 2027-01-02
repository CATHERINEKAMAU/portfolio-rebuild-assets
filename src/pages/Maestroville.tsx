import { motion } from 'framer-motion'
import { Img, Piece } from '../components/Media'
import { Parallax } from '../components/Motifs'
import { NextProject } from '../components/NextProject'
import { Lines, Reveal } from '../components/Reveal'
import type { MediaId } from '../content/media'

const all: MediaId[] = ['maestro-sale', 'maestro-valentines', 'maestro-madaraka', 'maestro-tip', 'maestro-checklist', 'maestro-article-1', 'maestro-article-2', 'maestro-article-3']

export function Maestroville() {
  return (
    <>
      <section className="mv-hero">
        <svg className="mv-roof" viewBox="0 0 1440 560" preserveAspectRatio="none" aria-hidden="true">
          <motion.path d="M-20 540L300 250L500 430L840 120L1030 300L1400 30" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.7, delay: 0.5, ease: [0.5, 0, 0.2, 1] }} />
        </svg>
        <div className="wrap">
          <p className="case-tags">Real Estate | Social Media | Digital Marketing</p>
          <Lines as="h1" now delay={0.4} className="display" lines={['Maestroville', 'Estates']} />
          <div className="mv-hero-row">
            <Reveal delay={0.7}><p className="mv-tagline">Helping people discover the brand through its digital presence.</p></Reveal>
            <Reveal delay={0.9} y={80} className="mv-hero-img" rotate={3}><Piece id="maestro-sale" set={all} eager sizes="(max-width:800px) 80vw, 36vw" /></Reveal>
          </div>
        </div>
      </section>

      <section className="mv-brand">
        <div className="wrap">
          <Reveal className="mv-logo"><Img id="maestro-logo" sizes="460px" /></Reveal>
          <Reveal className="mv-about" delay={0.1}>
            <h2>The brand</h2>
            <p className="lead">Maestroville Estates is a real estate brand. Its digital presence provides a space to showcase properties, share property information and connect with people interested in real estate.</p>
            <h2>My involvement</h2>
            <p>My work involved social media and digital marketing, with a focus on creating content and graphics that presented the brand and its property offerings.</p>
          </Reveal>
          <ul className="mv-list">
            {['Social media content development', 'Property promotional graphics', 'Visual presentation of property information', 'Digital communication and brand consistency'].map((t, i) => (
              <li key={t}><Reveal delay={i * 0.06} y={20}>{t}</Reveal></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mv-promote">
        <div className="wrap">
          <div className="mv-side">
            <Lines className="display" lines={['Promote', 'the property']} />
            <Reveal><p className="lead">Sale graphics put the essentials first: plot size, starting price and what comes with it. Seasonal posts keep the brand part of the days people are already celebrating.</p></Reveal>
          </div>
          <Reveal className="mv-val"><Piece id="maestro-valentines" set={all} caption={<><b>Valentine’s Day</b>A house as the gift, with the bow still on.</>} /></Reveal>
          <Parallax by={40} className="mv-mad"><Piece id="maestro-madaraka" set={all} caption={<><b>Madaraka Day</b>The Kenyan flag set inside the lettering, over the Nairobi skyline.</>} /></Parallax>
        </div>
      </section>

      <section className="mv-teach">
        <div className="wrap">
          <div className="mv-side">
            <Lines className="display" lines={['Prepare', 'the buyer']} />
            <Reveal><p className="lead">Promotion was balanced with buyer education, through first-time buyer checklists and Tip of the Day posts.</p></Reveal>
          </div>
          <Parallax by={30} className="mv-check"><Piece id="maestro-checklist" set={all} caption={<><b>First-time buyer checklist</b>Five things to know, from title deeds to after-sale support.</>} /></Parallax>
          <Reveal className="mv-tip" rotate={-2}><Piece id="maestro-tip" set={all} caption={<><b>Tip of the Day</b>One piece of advice per post, on clipped paper.</>} /></Reveal>
        </div>
      </section>

      <section className="mv-article">
        <div className="wrap">
          <Reveal className="mv-quote">
            <h2>The editorial</h2>
            <blockquote>Home is not just a place. It is the promise you make to your family.</blockquote>
            <p>An article on property ownership in Kenya, written for Maestroville in March 2026 to support the brand’s positioning. Open the pages to read it.</p>
          </Reveal>
          <div className="mv-pages">
            {(['maestro-article-1', 'maestro-article-2', 'maestro-article-3'] as const).map((id, i) => (
              <Reveal key={id} delay={i * 0.1} y={60}><Piece id={id} set={all} sizes="(max-width:800px) 60vw, 26vw" /></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mv-plan">
        <div className="wrap">
          <Reveal><h2>Behind the posts</h2></Reveal>
          <Reveal delay={0.08}><p className="lead">A 30-day social media audit and content strategy for Instagram and Facebook, a magazine-style property portfolio, and requirements for a website redesign.</p></Reveal>
          <Reveal delay={0.16}><h2>Looking back</h2><p>This project was about holding two jobs together: showing what is for sale, and helping people understand what they are buying. The checklist, the tips and the article carry the brand as much as the sale graphics do.</p></Reveal>
        </div>
      </section>
      <NextProject href="#court-crystals" name="The Court Crystals" bg="#8FD3F0" ink="#0c2340" />
    </>
  )
}
