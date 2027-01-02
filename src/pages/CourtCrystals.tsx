import { Img, PhoneCarousel, Piece } from '../components/Media'
import { Parallax } from '../components/Motifs'
import { NextProject } from '../components/NextProject'
import { Lines, Reveal } from '../components/Reveal'
import type { MediaId } from '../content/media'

const all: MediaId[] = ['cc-unstoppable', 'cc-gameday', 'cc-gameday2', 'cc-culture', 'cc-christmas', 'cc-santa', 'cc-seasons']
const swipe: MediaId[] = ['cc-swipe-1', 'cc-swipe-2', 'cc-swipe-3', 'cc-swipe-4', 'cc-swipe-5']
const finger: MediaId[] = ['cc-finger-0', 'cc-finger-1', 'cc-finger-2', 'cc-finger-3', 'cc-finger-4', 'cc-finger-5', 'cc-finger-6']

/** Markings of a netball court, seen from above. */
const Court = ({ className }: { className: string }) => (
  <svg className={`court ${className}`} viewBox="0 0 610 305" aria-hidden="true">
    <path d="M3 3h604v299H3zM203 3v299M407 3v299M3 72a80 80 0 0 1 0 161M607 72a80 80 0 0 0 0 161" /><circle cx="305" cy="152" r="26" />
  </svg>
)

export function CourtCrystals() {
  return (
    <>
      <section className="cc-hero">
        <Court className="cc-court" />
        <div className="wrap">
          <p className="case-tags">Sports | Social Media | Community Engagement</p>
          <Lines as="h1" now delay={0.4} className="display" lines={['The Court', 'Crystals']} />
          <Parallax by={40} className="cc-hero-img"><Piece id="cc-unstoppable" set={all} eager sizes="(max-width:800px) 90vw, 46vw" /></Parallax>
          <Reveal delay={0.8} className="cc-crest"><Img id="cc-logo" eager sizes="220px" /></Reveal>
          <Reveal delay={0.7} className="cc-tagline"><p>A little more than just the game.</p></Reveal>
        </div>
      </section>

      <section className="cc-story">
        <div className="wrap">
          <Reveal><p className="lead">The Court Crystals is a netball team and community built around the sport, competition and the people involved.</p></Reveal>
          <div className="cc-bibs" role="list" aria-label="My roles in the team">
            {['Player', 'Former university captain', 'Umpire', 'Junior coach'].map((t, i) => (
              <Reveal key={t} delay={i * 0.09} rotate={[-4, 3, -2, 4][i]}><span role="listitem">{t}</span></Reveal>
            ))}
          </div>
          <Reveal className="cc-personal"><p>My connection to the team goes beyond social media. I have been involved as a player, former university captain, umpire and junior coach. This gives me a personal understanding of the team, the sport and the community behind it.</p></Reveal>
        </div>
      </section>

      <section className="cc-match">
        <div className="wrap">
          <Lines className="display" lines={['Game', 'day']} />
          <Reveal className="cc-g1" rotate={-3} y={80}><Piece id="cc-gameday" set={all} /></Reveal>
          <Reveal className="cc-g2" rotate={3} y={120} delay={0.1}><Piece id="cc-gameday2" set={all} /></Reveal>
          <Reveal className="cc-match-text"><p className="lead">Match-day graphics put the players at the front and the fixtures right behind them: who, where and what time.</p></Reveal>
        </div>
      </section>

      <section className="cc-phones">
        <div className="wrap">
          <div className="cc-phones-text">
            <Lines className="display" lines={['Go on,', 'swipe']} />
            <Reveal><p className="lead">Two carousels, as they appear in the feed. One recruits by telling you not to swipe. The other is an inside joke for anyone who has ever played.</p></Reveal>
            <Reveal delay={0.1}><ul className="cc-list"><li>Recruitment and team promotional designs</li><li>Social media content and engagement</li></ul></Reveal>
          </div>
          <Reveal y={100} rotate={-3}><PhoneCarousel ids={swipe} label="Don’t swipe recruitment carousel" /></Reveal>
          <Reveal y={140} rotate={3} delay={0.12} className="cc-phone2"><PhoneCarousel ids={finger} label="Put a finger down, netball edition" /></Reveal>
        </div>
      </section>

      <section className="cc-team">
        <div className="wrap">
          <Reveal className="cc-video">
            <video controls preload="none" playsInline poster="./media/cc-video-poster.webp" width="848" height="478" aria-label="Meet the Court Crystals team video">
              <source src="./media/cc-meet-the-team.mp4" type="video/mp4" />
            </video>
          </Reveal>
          <div className="cc-team-text">
            <Lines className="display" lines={['Meet', 'the team']} />
            <Reveal><p className="lead">Player appreciation in the players’ own tone. Each one gets a card, a position and a nickname.</p></Reveal>
          </div>
          <Parallax by={30} className="cc-culture"><Piece id="cc-culture" set={all} caption={<><b>Court Culture</b>Photographs from the season, kept together in one post.</>} /></Parallax>
          <Reveal className="cc-result">
            <p className="cc-place">Second runners-up</p>
            <p>The team’s finish in the 2025–2026 Vijana Netball League.</p>
          </Reveal>
        </div>
      </section>

      <section className="cc-season">
        <div className="wrap">
          <Lines className="display" lines={['Off season,', 'still together']} />
          <Reveal y={60}><Piece id="cc-christmas" set={all} caption={<><b>Merry Christmas</b>A tree built from team photographs.</>} /></Reveal>
          <Reveal y={100} delay={0.08} className="cc-s2"><Piece id="cc-santa" set={all} caption={<><b>Dear Santa</b>A wish list with one serious request.</>} /></Reveal>
          <Reveal y={60} delay={0.16}><Piece id="cc-seasons" set={all} caption={<><b>Season’s greetings</b>A thank-you, and the date the league resumes.</>} /></Reveal>
          <Reveal className="cc-close"><p className="lead">I contribute to the team’s digital communication and creative work, helping communicate activities, celebrate players and keep the community informed. This project brings together my interest in sport, community and creative communication.</p></Reveal>
        </div>
      </section>
      <NextProject href="#solform" name="Solform" bg="#14432f" ink="#F1EFE8" />
    </>
  )
}
