import { motion } from 'framer-motion'
import { HangingCard, Portrait } from '../components/IdCard'
import { Arrow } from '../components/Media'
import { Flower, Parallax, Ring, Scallop, Spiral } from '../components/Motifs'

const up = { off: { y: '108%' }, on: { y: '0%' } }
const Word = ({ children, i, className = '' }: { children: string; i: number; className?: string }) => (
  <span className={`line ${className}`}>
    <motion.span className="line-in" variants={up} initial="off" animate="on"
      transition={{ duration: 0.9, delay: 0.45 + i * 0.1, ease: [0.2, 0.7, 0.2, 1] }}>{children}{' '}</motion.span>
  </span>
)
const Fade = ({ children, delay, className }: { children: React.ReactNode; delay: number; className?: string }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay }}>{children}</motion.div>
)

export function Hero() {
  return (
    <section id="home" className="hero">
      <Parallax by={-70} className="hero-ring"><Ring className="drift" color="var(--coral)" /></Parallax>
      <Parallax by={90} className="hero-spiral"><Spiral color="var(--rose)" /></Parallax>
      <Parallax by={-40} className="hero-flower"><Flower className="turn" color="var(--navy)" /></Parallax>

      <h1 className="hero-title">
        <span className="hero-l"><Word i={0}>I work</Word><Word i={1} className="to-right">with</Word><Word i={2} className="c-berry">brands,</Word></span>
        <span className="hero-r"><Word i={3}>ideas</Word><Word i={4} className="c-coral to-right">and</Word><Word i={5}>design.</Word></span>
      </h1>

      <HangingCard onLoad className="hero-card">
        <div className="badge-photo"><Portrait /></div>
        <Flower className="badge-flower" color="var(--blush)" />
        <div className="badge-name">
          <strong>Catherine<br />Kamau</strong>
          <span>Social Media Manager<br />Creative &amp; Marketing Strategist</span>
        </div>
      </HangingCard>

      <Fade delay={1.05} className="hero-intro">
        <p className="lead">I’m Catherine Kamau. I work across social media, digital marketing and graphic design, creating content and visuals for brands, businesses and communities.</p>
      </Fade>
      <Fade delay={1.2} className="hero-more">
        <p>My experience ranges from managing social media and developing content to designing promotional materials and working on brand identities.</p>
        <p>I enjoy the mix of planning, writing and design that goes into bringing a brand’s ideas to life.</p>
        <a className="btn" href="#work">Explore my work <Arrow /></a>
      </Fade>
      <Scallop color="var(--ivory)" flip />
    </section>
  )
}
