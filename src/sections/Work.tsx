import { Arrow, Pills, Reveal, Title } from '../components/Bits'
import { Img, Piece, PolaroidDeck } from '../components/Media'
import { courtInstagram } from '../content/site'
import type { MediaId } from '../content/media'

const brands: { id: string; name: string; tags: string; img: MediaId }[] = [
  { id: 'maestroville', name: 'Maestroville Estates', tags: 'Real estate, social media', img: 'maestro-madaraka' },
  { id: 'court-crystals', name: 'The Court Crystals', tags: 'Sports, community', img: 'cc-logo' },
  { id: 'solform', name: 'Solform', tags: 'Brand identity', img: 'sol-unisex' },
  { id: 'showcase', name: 'Graphic Showcase', tags: 'Posters, campaigns', img: 'gs-empower' },
]

export function WorkIntro() {
  return (
    <section id="work" data-nav="work" className="work">
      <div className="wrap">
        <div className="split">
          <Title sparkle>A few things I’ve worked on</Title>
          <Reveal><p>A selection of projects I’ve been involved in, from managing social media and creating content to developing brand identities and designing graphics.</p></Reveal>
        </div>
        <ul className="brands">
          {brands.map((b, i) => (
            <li key={b.id}><Reveal delay={i * 0.06}><a href={`#${b.id}`}><Img id={b.img} alt="" sizes="72px" /><span><b>{b.name}</b>{b.tags}</span><Arrow /></a></Reveal></li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const mv: MediaId[] = ['maestro-sale', 'maestro-valentines', 'maestro-madaraka', 'maestro-tip', 'maestro-checklist', 'maestro-article-1', 'maestro-article-2', 'maestro-article-3']
export function Maestroville() {
  return (
    <section id="maestroville" data-nav="work" className="story mv">
      <div className="wrap mv-grid">
        <div className="story-text">
          <Reveal className="mv-logo"><Img id="maestro-logo" sizes="170px" /></Reveal>
          <Title>Maestroville Estates</Title>
          <Reveal>
            <p>A real estate brand. Its digital presence showcases properties, shares property information and connects with people interested in real estate.</p>
            <p>I created content and graphics that balanced promotion with buyer education, from sale posts and seasonal creatives to a first-time buyer checklist and an article on property ownership in Kenya.</p>
          </Reveal>
          <Pills items={['Social media content', 'Property graphics', 'Content strategy', 'Editorial writing']} />
        </div>
        <Reveal className="mv-art">
          {mv.slice(0, 6).map((id) => <Piece key={id} id={id} set={mv} sizes="(max-width:800px) 45vw, 240px" />)}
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
              <p className="lead">A little more than just the game.</p>
              <p>A netball team and community. I’m a player and former captain, so I know the people behind the posts. I handle the team’s social media and design: match days, recruitment, player features and community updates.</p>
              <p>The team finished as second runners-up in the 2025–2026 Vijana Netball League.</p>
            </Reveal>
            <Pills items={['Match-day graphics', 'Recruitment', 'Player features', 'Community']} />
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
          <PolaroidDeck label="Put a finger down carousel, netball edition" ids={['cc-finger-0', 'cc-finger-1', 'cc-finger-2', 'cc-finger-3', 'cc-finger-4', 'cc-finger-5', 'cc-finger-6']} />
          <PolaroidDeck label="Don’t swipe recruitment carousel" ids={['cc-swipe-1', 'cc-swipe-2', 'cc-swipe-3', 'cc-swipe-4', 'cc-swipe-5']} every={2200} />
          <div className="cc-more">
            <video controls preload="none" playsInline poster="./media/cc-video-poster.webp" width="848" height="478" aria-label="Meet the Court Crystals team video"><source src="./media/cc-meet-the-team.mp4" type="video/mp4" /></video>
            <div className="quad">{(['cc-culture', 'cc-christmas', 'cc-santa', 'cc-seasons'] as const).map((id) => <Piece key={id} id={id} set={cc} sizes="200px" />)}</div>
          </div>
        </div>
      </div>
    </section>
  )
}

const sf: MediaId[] = ['sol-styleboard', 'sol-mens', 'sol-community', 'sol-unisex', 'sol-identity', 'sol-planner', 'sol-calendar', 'sol-palette', 'sol-showup', 'sol-checklist']
const palette = [['Forest', '#1D9E75'], ['Sage', '#9FE1CB'], ['Sunrise', '#EF9F27'], ['Warm sand', '#FAC775'], ['Linen', '#F1EFE8'], ['Bark', '#2C2C2A']]
const pillars: [string, number, string][] = [['Move with us', 30, '#1D9E75'], ['Real stories', 25, '#EF9F27'], ['Education', 20, '#9FE1CB'], ['Community', 15, '#FAC775'], ['Values', 10, '#F1EFE8']]

export function Solform() {
  return (
    <section id="solform" data-nav="work" className="story sf">
      <div className="wrap">
        <div className="split">
          <div><Title>Solform</Title><Reveal><p className="lead">From a name to a complete brand identity.</p></Reveal></div>
          <Reveal>
            <p>A speculative fitness and wellness brand I built to explore how an identity comes together, from logo, colour and voice to posters, products and a 30-day content plan.</p>
            <Pills items={['Brand identity', 'Content strategy', 'Captions', 'Mockups']} />
          </Reveal>
        </div>
        <Reveal className="bento">
          {(['sol-styleboard', 'sol-mens', 'sol-community', 'sol-unisex', 'sol-calendar', 'sol-identity', 'sol-planner'] as const).map((id, i) => <Piece key={id} id={id} set={sf} className={`b${i}`} sizes="(max-width:800px) 60vw, 420px" />)}
          <ul className="palette" aria-label="Colour palette">{palette.map(([n, c]) => <li key={n} style={{ background: c, color: n === 'Bark' ? '#fff' : '#2C2C2A' }}>{n}</li>)}</ul>
        </Reveal>
        <Reveal>
          <p className="pillar-h">Five content pillars</p>
          <ol className="pillars">{pillars.map(([n, p, c]) => <li key={n} style={{ flexGrow: p, background: c }}><b>{p}%</b>{n}</li>)}</ol>
        </Reveal>
      </div>
    </section>
  )
}
