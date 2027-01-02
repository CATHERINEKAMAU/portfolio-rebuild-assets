import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { Arrow } from '../components/Bits'
import { useLightbox } from '../components/Media'
import { contact, cvFile, portrait } from '../content/site'

const rise = (delay: number) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.75, delay } })
const bars = [3, 1, 2, 1, 4, 1, 1, 3, 2, 1, 1, 2, 4, 1, 2, 1, 3, 1, 1, 2, 1, 4, 2, 1, 3, 1, 2, 1, 1, 3, 1, 2, 4, 1, 1, 2, 3, 1]

/** The ID card from the introduction poster, rebuilt so it can hang and swing. */
function IdCard() {
  const still = useReducedMotion()
  const pull = useMotionValue(0)
  const rotate = useSpring(pull, { stiffness: 46, damping: 5 })
  let x = 0
  return (
    <motion.div className="hang" initial={still ? false : { y: '-110%' }} animate={{ y: 0 }} transition={{ type: 'spring', stiffness: 44, damping: 11, delay: 0.15 }}>
      <motion.div className="swing" style={{ rotate }} onPan={(_, i) => { if (!still) pull.set(Math.max(-20, Math.min(20, -i.offset.x / 10))) }} onPanEnd={() => pull.set(0)}>
        <div className="idle">
          <div className="strap" />
          <svg className="clip" viewBox="0 0 90 130" aria-hidden="true">
            <defs><linearGradient id="steel" x1="0" x2="1"><stop offset="0" stopColor="#6c6a74" /><stop offset=".35" stopColor="#f5f4f7" /><stop offset=".6" stopColor="#a9a7b0" /><stop offset="1" stopColor="#55535d" /></linearGradient></defs>
            <path d="M8 5h74v10a37 34 0 0 1-74 0z" fill="none" stroke="url(#steel)" strokeWidth="6" strokeLinejoin="round" />
            <rect x="37" y="46" width="16" height="18" rx="4" fill="url(#steel)" />
            <path d="M40 62l-9 38c-3 14 4 24 14 24s16-8 15-19L50 62" fill="none" stroke="url(#steel)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div className="card">
            <i className="slot" aria-hidden="true" />
            <div className="card-main">
              <img src={portrait} alt="Catherine Kamau, smiling, in glasses and a black jacket" width="298" height="359" draggable={false} />
              <strong>Catherine Kamau</strong>
              <p><b>Social Media Manager</b>Creative &amp; Marketing Strategist</p>
              <svg className="barcode" viewBox="0 0 110 22" preserveAspectRatio="none" aria-hidden="true">{bars.map((w, i) => { const at = x; x += w * 0.95 + 1; return <rect key={i} x={at} width={w * 0.95} height="22" /> })}</svg>
              <small>Create <i /> Strategise <i /> Grow</small>
            </div>
            <svg className="card-side" viewBox="0 0 50 480" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
              <path d="M0 0a80 80 0 0 0 50 72V6Q26 0 0 0z" fill="#F07855" /><path d="M0 160a80 80 0 0 1 50-74v60q-24 12-50 14z" fill="#702B46" />
              <path d="M0 246a80 80 0 0 1 50-72v58z" fill="#E9A0B5" /><path d="M26 250l24-14v28z" fill="#34334F" /><path d="M0 254a80 80 0 0 1 50 36v44H0z" fill="#F07855" />
              <path d="M0 342h38v138H0z" fill="#E9A0B5" /><path d="M43 342h7v138h-7z" fill="#702B46" />
            </svg>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export function Hero() {
  const open = useLightbox()
  return (
    <section id="home" data-nav="home" className="hero">
      <div className="wrap">
        <div className="hero-text">
          <motion.h1 {...rise(0.25)}>Let’s turn ideas into impact<i>.</i></motion.h1>
          <motion.p className="role" {...rise(0.4)}>Social Media Manager | Creative &amp; Marketing Strategist</motion.p>
          <motion.p className="hook" {...rise(0.5)}>I help brands find something worth saying, then design it so people stop and look.</motion.p>
          <motion.p {...rise(0.55)}>I’m Catherine Kamau, a social media manager and designer in Nairobi. Strategy, copy and finished graphics all come from one person, and I’ve done that work in real estate, insurance and sport.</motion.p>
          <motion.a className="btn" href="#work" {...rise(0.6)}>Explore my work <Arrow /></motion.a>
          <motion.button type="button" className="btn line" onClick={() => open(['cv-page'], 0, cvFile)} {...rise(0.65)}>View my CV</motion.button>
          <motion.a className="in-link" href={contact.linkedin.url} target="_blank" rel="noreferrer" {...rise(0.7)}><img src="./logos/linkedin.svg" alt="" width="22" height="22" />LinkedIn</motion.a>
        </div>
        <IdCard />
      </div>
    </section>
  )
}
