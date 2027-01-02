import { useState } from 'react'
import { Arrow, Reveal, Title } from '../components/Bits'
import { Img, Piece, PolaroidDeck } from '../components/Media'
import { courtInstagram } from '../content/site'
import { captions, palette, pillars, voice, weeks } from '../content/solform'
import type { MediaId } from '../content/media'

const brands: { id: string; name: string; tags: string; img: MediaId }[] = [
  { id: 'maestroville', name: 'Maestroville Estates', tags: 'Real estate, social media', img: 'maestro-logo' },
  { id: 'court-crystals', name: 'The Court Crystals', tags: 'Sports, community', img: 'cc-logo' },
  { id: 'solform', name: 'Solform', tags: 'Brand identity', img: 'sol-unisex' },
  { id: 'showcase', name: 'Graphic Showcase', tags: 'Posters, campaigns', img: 'gs-empower' },
]

export function WorkIntro() {
  return (
    <section id="work" data-nav="work" className="work">
      <div className="wrap">
        <div className="split">
          <Title>A few things I’ve worked on</Title>
          <Reveal><p>Social media for a real estate company and a netball team, a fitness brand I invented, and a set of posters.</p></Reveal>
        </div>
        <ul className="brands">
          {brands.map((b, i) => (
            <li key={b.id}><Reveal delay={i * 0.06}><a href={`#${b.id}`}><span className="thumb"><Img id={b.img} alt="" sizes="90px" /></span><span className="what"><b>{b.name}</b>{b.tags}</span><Arrow /></a></Reveal></li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const mv: MediaId[] = ['maestro-tip', 'maestro-checklist', 'maestro-sale', 'maestro-valentines', 'maestro-madaraka']
const Mv = ({ id }: { id: MediaId }) => <Piece id={id} set={mv} sizes="(max-width:800px) 45vw, 240px" />

export function Maestroville() {
  return (
    <section id="maestroville" data-nav="work" className="story mv">
      <div className="wrap">
        <div className="mv-grid">
          <div className="story-text">
            <Reveal className="mv-logo"><Img id="maestro-logo" sizes="170px" /></Reveal>
            <Title>Maestroville Estates</Title>
            <Reveal>
              <p className="lead">Selling land to people who are right to be careful.</p>
              <p>Maestroville sells homes and land in Kenya. For most buyers it’s the biggest payment they will ever make, and they’ve heard the stories about bad title deeds. A feed of “for sale” posts doesn’t settle those nerves, so I planned one that teaches as well as sells.</p>
            </Reveal>
          </div>
          <Reveal>
            <ol className="steps">
              <li><b>Look first</b>A 30-day social media audit covering Instagram and Facebook.</li>
              <li><b>Set the balance</b>A content strategy that mixes promotion with buyer education.</li>
              <li><b>Make it</b>Property graphics, video and writing that fit the company’s brand.</li>
              <li><b>Take it further</b>A magazine-style property portfolio and a requirements document for the website redesign.</li>
            </ol>
          </Reveal>
        </div>
        <Reveal className="lanes">
          <div className="lane l3"><h3>Teach</h3><p>Answer the questions buyers are shy to ask: titles, hidden costs, when to slow down. Useful whether or not they buy.</p>
            <div><Mv id="maestro-tip" /><Mv id="maestro-checklist" /><a className="article-card" href="#article"><small>Article</small><b>Home is not just a place</b><span>Read it <Arrow /></span></a></div></div>
          <div className="lane l1"><h3>Sell</h3><p>Price, features and a phone number, readable at a glance.</p><div><Mv id="maestro-sale" /></div></div>
          <div className="lane l2"><h3>Join in</h3><p>Show up on the days people are already celebrating, with home as the link.</p><div><Mv id="maestro-valentines" /><Mv id="maestro-madaraka" /></div></div>
        </Reveal>
      </div>
    </section>
  )
}

const cc: MediaId[] = ['cc-gameday', 'cc-gameday2', 'cc-christmas', 'cc-culture', 'cc-santa', 'cc-seasons']
const feed: MediaId[] = ['cc-seasons', 'cc-christmas', 'cc-santa', 'cc-finger-0', 'cc-culture', 'cc-swipe-1', 'cc-gameday2', 'cc-finger-3', 'cc-gameday']

const Phone = ({ id, className }: { id: MediaId; className: string }) => (
  <div className={`phone ${className}`}><div className="screen"><div className="phone-head"><img src="./media/cc-logo-sm.webp" alt="" width="22" height="22" />The Court Crystals</div><Piece id={id} set={cc} sizes="200px" /><div className="phone-lines" aria-hidden="true"><i /><i /></div></div></div>
)
const Feed = () => (
  <div className="screen">
    <div className="feed-top"><img src="./media/cc-logo-sm.webp" alt="" width="52" height="52" /><b>The Court Crystals</b></div>
    <div className="feed">{feed.map((id) => <Img key={id} id={id} alt="" sizes="90px" />)}</div>
    {courtInstagram && <span className="feed-go">Open Instagram</span>}
  </div>
)

export function CourtCrystals() {
  return (
    <section id="court-crystals" data-nav="work" className="story cc">
      <div className="wrap">
        <div className="cc-top">
          <div className="story-text">
            <Title>The Court Crystals</Title>
            <Reveal>
              <p className="lead">I don’t just post about this team. I play for it.</p>
              <p>The Court Crystals are a netball club in Nairobi, and I’m a player and former captain. That decides how I run the page: real players on the match-day posts, jokes netballers will get, and the same blues and crest so you can tell a post is ours.</p>
              <p>The team finished as second runners-up in the 2025–2026 Vijana Netball League.</p>
            </Reveal>
          </div>
          <Reveal className="phones">
            <Phone id="cc-gameday" className="a" />
            {courtInstagram
              ? <a className="phone b" href={courtInstagram} target="_blank" rel="noreferrer" aria-label="The Court Crystals on Instagram"><Feed /></a>
              : <div className="phone b" role="img" aria-label="A phone showing nine Court Crystals posts as a feed"><Feed /></div>}
            <Phone id="cc-gameday2" className="c" />
          </Reveal>
        </div>
        <div className="cc-decks">
          <div><h3>Start a conversation</h3><p>A netball take on “put a finger down”. Each slide is a habit players will own up to, and the last one asks for their score in the comments.</p>
            <PolaroidDeck label="Put a finger down carousel, netball edition" ids={['cc-finger-0', 'cc-finger-1', 'cc-finger-2', 'cc-finger-3', 'cc-finger-4', 'cc-finger-5', 'cc-finger-6']} /></div>
          <div><h3>Find new players</h3><p>Tell people not to swipe and they will. Three slides of teasing, then the team photo, then the invitation to join.</p>
            <PolaroidDeck label="Don’t swipe recruitment carousel" ids={['cc-swipe-1', 'cc-swipe-2', 'cc-swipe-3', 'cc-swipe-4', 'cc-swipe-5']} every={2200} /></div>
          <div><h3>Keep the club close</h3><p>Between matches the page introduces the team, shares photos and marks the holidays, so it stays alive when the league stops.</p>
            <div className="cc-more">
              <video controls preload="none" playsInline poster="./media/cc-video-poster.webp" width="848" height="478" aria-label="Meet the Court Crystals team video"><source src="./media/cc-meet-the-team.mp4" type="video/mp4" /></video>
              <div className="quad">{(['cc-culture', 'cc-christmas', 'cc-santa', 'cc-seasons'] as const).map((id) => <Piece key={id} id={id} set={cc} sizes="200px" />)}</div>
            </div></div>
        </div>
      </div>
    </section>
  )
}

const sf: MediaId[] = ['sol-styleboard', 'sol-identity', 'sol-palette', 'sol-mens', 'sol-community', 'sol-unisex', 'sol-showup', 'sol-checklist', 'sol-calendar', 'sol-planner']
const Sol = ({ id, className, sizes = '(max-width:800px) 50vw, 360px' }: { id: MediaId; className?: string; sizes?: string }) => <Piece id={id} set={sf} className={className} sizes={sizes} />

/** A row of buttons that swaps the panel below it. */
function Switch({ label, names, at, set }: { label: string; names: string[]; at: number; set: (i: number) => void }) {
  return <div className="switch" role="group" aria-label={label}>{names.map((n, i) => <button key={n} type="button" aria-pressed={i === at} onClick={() => set(i)}>{n}</button>)}</div>
}

export function Solform() {
  const [week, setWeek] = useState(0)
  const [cap, setCap] = useState(0)
  return (
    <section id="solform" data-nav="work" className="story sf">
      <div className="wrap">
        <div className="split">
          <div><Title>Solform</Title><Reveal><p className="lead">A fitness brand, built from the name up.</p></Reveal></div>
          <Reveal>
            <p>Solform is a practice project, not a real client. I wrote my own brief for a wellness brand aimed at people tired of hustle-culture fitness, then did the whole job: name, logo, colours, voice, products and a month of content.</p>
          </Reveal>
        </div>

        <Reveal className="sf-row sf-name">
          <div><h3>The name</h3><p><b>Sol</b> is the sun: warmth, energy, a new day.</p><p><b>Form</b> is movement, discipline and shape.</p><p>The sunrise in the logo joins the two. The line under it reads “Move with purpose. Grow with people.”</p></div>
          <Sol id="sol-styleboard" sizes="(max-width:800px) 90vw, 700px" />
        </Reveal>

        <Reveal className="sf-row sf-look">
          <Sol id="sol-identity" sizes="(max-width:800px) 90vw, 560px" />
          <div>
            <h3>Colour and type</h3>
            <p>Greens for calm, sunrise orange for energy, and linen and bark so the page can rest. Montserrat does the reading work and a script carries the logo.</p>
            <ul className="palette" aria-label="Colour palette">{palette.map((c) => <li key={c.name} style={{ background: c.hex, color: c.ink }}><b>{c.name}</b>{c.hex}</li>)}</ul>
          </div>
        </Reveal>

        <Reveal className="sf-block">
          <h3>On products and posts</h3>
          <div className="sf-strip">{(['sol-mens', 'sol-community', 'sol-unisex', 'sol-showup', 'sol-palette'] as const).map((id) => <Sol key={id} id={id} />)}</div>
        </Reveal>

        <Reveal className="sf-block">
          <h3>How it speaks</h3>
          <ul className="voice">{voice.map(([n, t]) => <li key={n}><b>{n}</b>{t}</li>)}</ul>
        </Reveal>

        <Reveal className="sf-row sf-cap">
          <div>
            <Switch label="Sample captions" names={captions.map((c) => c.tab)} at={cap} set={setCap} />
            <blockquote aria-live="polite">{captions[cap].lines.map((l) => <p key={l}>{l}</p>)}<footer>{captions[cap].where}</footer></blockquote>
          </div>
          <div className="manifesto"><h3>From the manifesto</h3><p>“We don’t believe your body is a problem to fix. We believe it’s a home to come back to.”</p></div>
        </Reveal>

        <Reveal className="sf-block">
          <h3>What it posts, and how often</h3>
          <ol className="pillars">{pillars.map((p) => <li key={p.name} style={{ flexGrow: p.pct, background: p.bg }}><b>{p.pct}%</b>{p.name}</li>)}</ol>
          <p className="platforms"><span><b>Instagram</b> gets the tidy feed, longer captions, saves and polls.</span><span><b>TikTok</b> gets rougher video, quick hooks, duets and stitches.</span></p>
        </Reveal>

        <Reveal className="sf-row sf-plan">
          <div>
            <h3>The first month</h3>
            <Switch label="Weeks" names={weeks.map((w, i) => `${i + 1}. ${w.name}`)} at={week} set={setWeek} />
            <ol className="posts">{weeks[week].posts.map(([d, p, idea, f]) => <li key={d}><b>{d}</b><span>{idea}</span><small>{p}, {f}</small></li>)}</ol>
          </div>
          <div className="sf-docs"><Sol id="sol-calendar" /><Sol id="sol-planner" /></div>
        </Reveal>
      </div>
    </section>
  )
}
