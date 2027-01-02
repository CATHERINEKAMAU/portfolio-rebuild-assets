import type { CSSProperties, ReactNode } from 'react'
import { motion } from 'framer-motion'

export function Reveal({ children, delay = 0, className, style }: { children: ReactNode; delay?: number; className?: string; style?: CSSProperties }) {
  return (
    <motion.div className={className} style={style} initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -7% 0px' }} transition={{ duration: 0.7, delay, ease: [0.2, 0.7, 0.2, 1] }}>{children}</motion.div>
  )
}

export const Sparkle = ({ className = '' }: { className?: string }) => (
  <svg className={`sparkle ${className}`} viewBox="0 0 60 60" aria-hidden="true">
    <path d="M26 8c2 14 6 18 20 20-14 2-18 6-20 20-2-14-6-18-20-20 14-2 18-6 20-20z" /><path d="M48 2c1 6 3 8 9 9-6 1-8 3-9 9-1-6-3-8-9-9 6-1 8-3 9-9z" /><path d="M48 42c.7 4 2 5.300 6 6-4 .7-5.300 2-6 6-.7-4-2-5.300-6-6 4-.7 5.300-2 6-6z" />
  </svg>
)

/** Headings end in a coloured full stop, as on the ID-card poster. */
export const Title = ({ children, sparkle, end = '.' }: { children: ReactNode; sparkle?: boolean; end?: string }) => (
  <Reveal className="title"><h2>{children}<i>{end}</i></h2>{sparkle && <Sparkle />}</Reveal>
)

export const Pills = ({ items }: { items: string[] }) => <ul className="pills">{items.map((t) => <li key={t}>{t}</li>)}</ul>

export const Arrow = ({ back }: { back?: boolean }) => (
  <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true" style={back ? { transform: 'scaleX(-1)' } : undefined}><path d="M4 12h15M13 6l6 6-6 6" /></svg>
)
