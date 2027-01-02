import type { CSSProperties, ReactNode } from 'react'
import { motion } from 'framer-motion'

export function Reveal({ children, delay = 0, className, style }: { children: ReactNode; delay?: number; className?: string; style?: CSSProperties }) {
  return (
    <motion.div className={className} style={style} initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -7% 0px' }} transition={{ duration: 0.7, delay, ease: [0.2, 0.7, 0.2, 1] }}>{children}</motion.div>
  )
}

/** Headings end in a coloured full stop, as on the ID-card poster. */
export const Title = ({ children, end = '.' }: { children: ReactNode; end?: string }) => (
  <Reveal className="title"><h2>{children}<i>{end}</i></h2></Reveal>
)

export const Pills = ({ items }: { items: string[] }) => <ul className="pills">{items.map((t) => <li key={t}>{t}</li>)}</ul>

export const Arrow = ({ back }: { back?: boolean }) => (
  <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true" style={back ? { transform: 'scaleX(-1)' } : undefined}><path d="M4 12h15M13 6l6 6-6 6" /></svg>
)
