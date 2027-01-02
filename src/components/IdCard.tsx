import type { ReactNode } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { portrait } from '../content/site'
import { Flower } from './Motifs'

const clamp = (n: number, m: number) => Math.max(-m, Math.min(m, n))

/** The badge hangs from above and swings like a pendulum when it is pulled sideways. */
export function HangingCard({ children, className = '', onLoad }: { children: ReactNode; className?: string; onLoad?: boolean }) {
  const still = useReducedMotion()
  const pull = useMotionValue(0)
  const rotate = useSpring(pull, { stiffness: 46, damping: 5, mass: 1 })
  return (
    <motion.div className={`hang ${className}`} initial={still ? 'down' : 'up'}
      {...(onLoad ? { animate: 'down' } : { whileInView: 'down', viewport: { once: true, amount: 0.2 } })}>
      <motion.div className="hang-drop" variants={{ up: { y: '-130%' }, down: { y: '0%' } }}
        transition={{ type: 'spring', stiffness: 42, damping: 11, delay: onLoad ? 0.25 : 0.1 }}>
        <motion.div className="hang-swing" style={{ rotate }}
          onPan={(_, info) => { if (!still) pull.set(clamp(-info.offset.x / 9, 24)) }}
          onPanEnd={() => pull.set(0)}>
          <div className="hang-idle">
            <div className="strap" aria-hidden="true"><span>CATHERINE KAMAU&ensp;✳&ensp;CATHERINE KAMAU&ensp;✳&ensp;CATHERINE KAMAU</span></div>
            <svg className="clip" viewBox="0 0 80 120" aria-hidden="true">
              <defs><linearGradient id="steel" x1="0" x2="1"><stop offset="0" stopColor="#8d8b94" /><stop offset=".35" stopColor="#f4f3f6" /><stop offset=".6" stopColor="#b3b1ba" /><stop offset="1" stopColor="#6f6d78" /></linearGradient></defs>
              <path d="M12 6h56l-8 24a21 21 0 0 1-40 0z" fill="none" stroke="url(#steel)" strokeWidth="7" strokeLinejoin="round" />
              <rect x="32" y="40" width="16" height="22" rx="5" fill="url(#steel)" />
              <path d="M40 60c-14 8-17 26-10 38 5 9 18 9 21-1 2-8-4-11-7-8" fill="none" stroke="url(#steel)" strokeWidth="7" strokeLinecap="round" />
              <path d="M46 64c8 8 9 18 6 27" fill="none" stroke="url(#steel)" strokeWidth="5" strokeLinecap="round" />
            </svg>
            <div className="badge"><i className="badge-slot" aria-hidden="true" />{children}</div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

/** The real portrait when it has been supplied; until then an honest, labelled stand-in. */
export function Portrait({ tag = true }: { tag?: boolean }) {
  if (portrait) return <img className="portrait" src={portrait} alt="Catherine Kamau" draggable={false} />
  return (
    <div className="portrait portrait-empty">
      <Flower className="pe-flower" />
      <span className="pe-mono" aria-hidden="true">CK</span>
      {tag && <span className="pe-tag mono">Portrait to be added</span>}
    </div>
  )
}
