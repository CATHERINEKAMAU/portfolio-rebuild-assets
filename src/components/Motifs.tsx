import { useRef, type CSSProperties, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

type P = { className?: string; style?: CSSProperties; color?: string }

/** Six-petal flower: the recurring mark of the site. */
export const flowerPath = (() => {
  const pts: string[] = []
  const n = 6
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2
    const b = a + Math.PI / n
    const at = (r: number, t: number) => `${(50 + r * Math.cos(t)).toFixed(2)} ${(50 + r * Math.sin(t)).toFixed(2)}`
    if (i === 0) pts.push(`M${at(23, a - Math.PI / n)}`)
    pts.push(`C${at(38, a - 0.42)} ${at(54, a - 0.2)} ${at(48, a + 0.06)}`)
    pts.push(`C${at(44, a + 0.26)} ${at(31, a + 0.36)} ${at(23, b)}`)
  }
  return pts.join('') + 'Z'
})()

export const Flower = ({ className = '', style, color = 'currentColor' }: P) => (
  <svg className={`flower ${className}`} style={style} viewBox="0 0 100 100" aria-hidden="true">
    <path d={flowerPath} fill={color} />
  </svg>
)

const spiral = (() => {
  let d = ''
  for (let t = 0; t <= Math.PI * 5.2; t += 0.14) {
    const r = 3 + t * 2.62
    d += `${d ? 'L' : 'M'}${(50 + r * Math.cos(t)).toFixed(2)} ${(50 + r * Math.sin(t)).toFixed(2)}`
  }
  return d
})()

/** Spiral that draws itself when it scrolls into view. */
export const Spiral = ({ className = '', style, color = 'currentColor' }: P) => (
  <svg className={`spiral ${className}`} style={style} viewBox="0 0 100 100" aria-hidden="true">
    <motion.path
      d={spiral} fill="none" stroke={color} strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round"
      initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1.8, ease: [0.3, 0, 0.2, 1] }}
    />
  </svg>
)

export const Ring = ({ className = '', style, color = 'currentColor' }: P) => (
  <span className={`ring ${className}`} style={{ borderColor: color, ...style }} aria-hidden="true" />
)

/** Scalloped edge that carries one section's colour into the next. */
export const Scallop = ({ color, flip }: { color: string; flip?: boolean }) => (
  <div className={`scallop${flip ? ' flip' : ''}`} style={{ '--c': color } as CSSProperties} aria-hidden="true" />
)

/** Moves its content at a different speed from the page. */
export function Parallax({ by = 60, className, style, children }: { by?: number; className?: string; style?: CSSProperties; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [by, -by])
  return <div ref={ref} className={className} style={style}><motion.div style={{ y }}>{children}</motion.div></div>
}
