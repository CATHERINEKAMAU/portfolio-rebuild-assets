import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Reveal, Title } from '../components/Bits'
import { Img, useLightbox } from '../components/Media'
import { media, showcase, styles } from '../content/media'

const n = showcase.length
const STEP = 360 / 17 // degrees between pieces on the curve
const SPAN = n * STEP

/** Twelve pieces travel along the inside of a cylinder, like a curved screen seen from the middle of the room. */
function CurvedScreen() {
  const open = useLightbox()
  const still = useReducedMotion()
  const stage = useRef<HTMLDivElement>(null)
  const cards = useRef<(HTMLButtonElement | null)[]>([])
  const [paused, setPaused] = useState(false)
  const hold = useRef(false)
  hold.current = paused || !!still

  useEffect(() => {
    const el = stage.current!
    let angle = 0, speed = still ? 0 : 1, hover = false, seen = true, last = performance.now(), frame = 0, t = 0, fling = 0
    let drag: { x: number; moved: number } | null = null
    const draw = () => {
      const w = cards.current[0]!.offsetWidth
      const r = (w * 1.1) / (2 * Math.tan((STEP * Math.PI) / 360))
      el.style.perspective = `${r * 1.25}px`
      cards.current.forEach((c, i) => {
        let a = (((i * STEP + angle) % SPAN) + SPAN) % SPAN
        if (a > SPAN / 2) a -= SPAN
        const shown = Math.abs(a) < 74
        c!.style.visibility = shown ? 'visible' : 'hidden'
        if (!shown) return
        c!.style.opacity = String(Math.min(1, (74 - Math.abs(a)) / 12))
        c!.style.transform = `translate(-50%, -50%) translateY(${(Math.sin(t * 0.8 + i * 1.9) * 9).toFixed(1)}px) translateZ(${r * 0.28}px) rotateY(${-a}deg) translateZ(${-r}px)`
      })
    }
    const tick = (now: number) => {
      const dt = Math.min(50, now - last) / 1000
      last = now
      const go = !hold.current && !hover && !drag && !document.querySelector('dialog[open]')
      speed += ((go ? 1 : 0) - speed) * Math.min(1, dt * 4)
      fling *= Math.exp(-dt * 3)
      if (!still) t += dt
      if (seen) { angle -= (7 * speed - (drag ? 0 : fling)) * dt; draw() }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    const over = (e: PointerEvent) => { if (e.pointerType === 'mouse') hover = !!(e.target as Element).closest('button') }
    const leave = () => { hover = false }
    const down = (e: PointerEvent) => { if (!e.button) { drag = { x: e.clientX, moved: 0 }; fling = 0 } }
    const move = (e: PointerEvent) => {
      if (!drag) return
      const dx = e.clientX - drag.x
      drag.x = e.clientX; drag.moved += Math.abs(dx); angle += dx * 0.09; fling = dx * 2.2
      if (drag.moved > 6) el.dataset.drag = '1'
    }
    const up = () => { drag = null; setTimeout(() => delete el.dataset.drag, 30) }
    const focus = (e: FocusEvent) => { const i = cards.current.indexOf(e.target as HTMLButtonElement); if (i >= 0 && (e.target as Element).matches(':focus-visible')) { angle = -i * STEP; hover = true } }
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting })
    io.observe(el)
    el.addEventListener('pointerover', over); el.addEventListener('pointerleave', leave); el.addEventListener('pointerdown', down)
    el.addEventListener('focusin', focus); el.addEventListener('focusout', leave)
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up)
    return () => {
      cancelAnimationFrame(frame); io.disconnect()
      el.removeEventListener('pointerover', over); el.removeEventListener('pointerleave', leave); el.removeEventListener('pointerdown', down)
      el.removeEventListener('focusin', focus); el.removeEventListener('focusout', leave)
      window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up)
    }
  }, [still])

  return (
    <>
      <div className="curve" ref={stage}>
        {showcase.map((id, i) => (
          <button key={id} type="button" ref={(b) => { cards.current[i] = b }} aria-label={`View larger: ${media(id).title}`} onClick={() => { if (!stage.current?.dataset.drag) open(showcase, i) }}>
            <Img id={id} alt="" sizes="(max-width:800px) 60vw, 380px" />
          </button>
        ))}
      </div>
      {!still && <button type="button" className="curve-pause" onClick={() => setPaused(!paused)}>{paused ? 'Play' : 'Pause'}</button>}
    </>
  )
}

function StyleGuide() {
  const open = useLightbox()
  return (
    <div className="wrap">
      <h3 className="guide-h">The styles, and what they mean</h3>
      <ul className="guide">
        {styles.map((s, i) => (
          <li key={s.id}>
            <button type="button" onClick={() => open(showcase, i)} aria-label={`See the ${s.name} piece`}><Img id={s.id} alt="" sizes="72px" /></button>
            <div><h4>{s.name}</h4><p>{s.text}</p></div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Showcase() {
  return (
    <section id="showcase" data-nav="work" className="show glow">
      <div className="wrap split">
        <Title>Other things I’ve designed</Title>
        <Reveal>
          <p>Posters, product ads and personal experiments. The subject decides the style, so no two look alike.</p>
        </Reveal>
      </div>
      <CurvedScreen />
      <StyleGuide />
    </section>
  )
}
