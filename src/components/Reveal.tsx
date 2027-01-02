import type { CSSProperties, ElementType, ReactNode } from 'react'
import { motion } from 'framer-motion'

const ease = [0.2, 0.7, 0.2, 1] as const

/** Lifts content into place the first time it is seen. */
export function Reveal({ children, delay = 0, y = 36, rotate = 0, className, style }: {
  children: ReactNode; delay?: number; y?: number; rotate?: number; className?: string; style?: CSSProperties
}) {
  return (
    <motion.div className={className} style={style}
      initial={{ opacity: 0, y, rotate: rotate ? rotate * 3 : 0 }} whileInView={{ opacity: 1, y: 0, rotate }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }} transition={{ duration: 0.8, delay, ease }}>
      {children}
    </motion.div>
  )
}

/** Headline whose lines rise one after another from behind an edge. */
export function Lines({ as: Tag = 'h2', lines, className, delay = 0, now }: {
  as?: ElementType; lines: ReactNode[]; className?: string; delay?: number; now?: boolean
}) {
  const shown = { y: '0%' }
  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <motion.span key={i} className="line" initial="off" viewport={{ once: true, amount: 0.4 }}
          {...(now ? { animate: 'on' } : { whileInView: 'on' })}>
          <motion.span className="line-in" variants={{ off: { y: '105%' }, on: shown }}
            transition={{ duration: 0.85, delay: delay + i * 0.09, ease }}>
            {line}{i < lines.length - 1 ? ' ' : ''}
          </motion.span>
        </motion.span>
      ))}
    </Tag>
  )
}
