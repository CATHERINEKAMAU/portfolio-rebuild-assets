import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Flower, Ring, Spiral } from '../components/Motifs'
import { Lines } from '../components/Reveal'
import { process } from '../content/site'

const colours = ['#D9C9C0', '#F8DDE3', '#F07855', '#E9A0B5', '#FAF7F3']
const art = [
  <Ring key="a" color="var(--navy)" />,
  <span key="b" className="plan" aria-hidden="true">{Array.from({ length: 15 }, (_, i) => <i key={i} />)}</span>,
  <Flower key="c" color="var(--berry)" className="turn" />,
  <span key="d" className="rings3" aria-hidden="true"><i /><i /><i /></span>,
  <Spiral key="e" color="var(--coral)" />,
]

const useWide = () => {
  const q = '(min-width: 900px) and (min-height: 560px)'
  const [wide, set] = useState(() => matchMedia(q).matches)
  useEffect(() => {
    const m = matchMedia(q)
    const f = () => set(m.matches)
    m.addEventListener('change', f)
    return () => m.removeEventListener('change', f)
  }, [])
  return wide
}

const Stage = ({ i, moving }: { i: number; moving: boolean }) => (
  <li className={`stage s${i}`} style={moving ? undefined : { background: colours[i] }}>
    <span className="stage-art">{art[i]}</span>
    <span className="stage-num" aria-hidden="true">0{i + 1}</span>
    <div className="stage-text"><h3>{process[i].word}</h3><p>{process[i].text}</p></div>
  </li>
)

/** Wide screens travel sideways along one drawn line; small screens and reduced motion get a stacked version. */
export function Process() {
  const still = useReducedMotion()
  const moving = useWide() && !still
  return moving ? <Journey /> : (
    <section id="process" className="process stacked">
      <div className="wrap process-head"><Lines className="display" lines={['How I approach', 'the work']} /></div>
      <ol>{process.map((p, i) => <Stage key={p.word} i={i} moving={false} />)}</ol>
    </section>
  )
}

function Journey() {
  const ref = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [dist, setDist] = useState(0)
  useEffect(() => {
    const measure = () => setDist(Math.max(0, (track.current?.scrollWidth ?? 0) - document.documentElement.clientWidth))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(track.current!)
    ro.observe(document.documentElement)
    return () => ro.disconnect()
  }, [])
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const x = useTransform(p, [0, 1], [0, -dist])
  const background = useTransform(p, [0.05, 0.28, 0.5, 0.74, 0.97], colours)
  const pathLength = useTransform(p, [0, 1], [0.1, 1])
  return (
    <section id="process" ref={ref} className="process journey" style={{ height: `calc(100vh + ${dist}px)` }}>
      <motion.div className="journey-view" style={{ background }}>
        <motion.div className="journey-track" ref={track} style={{ x }}>
          <svg className="journey-line" viewBox="0 0 4000 600" preserveAspectRatio="none" aria-hidden="true">
            <motion.path style={{ pathLength }} d="M0 430C300 430 420 120 760 150S1180 520 1480 470 1900 90 2250 150 2660 540 3010 450 3500 110 4000 260" />
          </svg>
          <div className="process-head"><Lines className="display" lines={['How I', 'approach', 'the work']} /></div>
          <ol>{process.map((s, i) => <Stage key={s.word} i={i} moving />)}</ol>
        </motion.div>
      </motion.div>
    </section>
  )
}
