import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Img, useLightbox } from '../components/Media'
import { Ring } from '../components/Motifs'
import { NextProject } from '../components/NextProject'
import { Lines, Reveal } from '../components/Reveal'
import { media, showcase } from '../content/media'

/* Where each piece floats: height in the room, size, tilt and speed.
   Nearer pieces are larger, faster and in front. Wide and narrow screens get their own arrangement. */
const wide = [
  [4, 25, -4, 34], [50, 29, 3, 44], [12, 19, 5, 24], [55, 21, -3, 28], [3, 27, 2, 40], [44, 33, -2, 52],
  [8, 20, -5, 26], [56, 24, 4, 36], [2, 30, 3, 46], [52, 19, -5, 22], [10, 24, 4, 32], [47, 28, -3, 42],
]
const narrow = [
  [3, 52, -4, 20], [54, 58, 3, 28], [26, 44, 5, 15], [60, 46, -3, 18], [2, 56, 2, 26], [48, 64, -2, 32],
  [7, 46, -5, 16], [60, 52, 4, 24], [3, 60, 3, 30], [56, 44, -5, 14], [9, 52, 4, 20], [51, 60, -3, 27],
]
const GAP = { wide: 17, narrow: 37 }

function FloatingRoom() {
  const open = useLightbox()
  const room = useRef<HTMLDivElement>(null)
  const items = useRef<(HTMLButtonElement | null)[]>([])
  const [paused, setPaused] = useState(false)
  const pausedRef = useRef(false)
  pausedRef.current = paused

  useEffect(() => {
    const el = room.current!
    const mq = matchMedia('(max-width: 800px)')
    let vw = el.clientWidth, set = mq.matches ? narrow : wide, gap = mq.matches ? GAP.narrow : GAP.wide
    const pos = showcase.map(() => 0)
    const place = () => {
      vw = el.clientWidth
      set = mq.matches ? narrow : wide
      gap = mq.matches ? GAP.narrow : GAP.wide
      showcase.forEach((_, i) => {
        const b = items.current[i]!
        const [top, size, tilt, speed] = set[i]
        pos[i] = (i * gap - 6) * vw / 100
        b.style.top = `${top}%`
        b.style.width = mq.matches ? `${size}vw` : `min(${size}vw, ${size * 1.72}vh)`
        b.style.zIndex = String(Math.round(speed))
        b.style.setProperty('--tilt', `${tilt}deg`)
      })
    }
    place()
    let hover = false, seen = true, ease = 1, last = performance.now(), frame = 0, t = 0
    let drag: { x: number; moved: number } | null = null
    let throwV = 0
    const shift = (i: number, dx: number) => {
      const span = showcase.length * gap * vw / 100
      const w = vw * 0.66
      pos[i] += dx
      if (pos[i] < -w) pos[i] += span
      else if (pos[i] > span - w) pos[i] -= span
    }
    const tick = (now: number) => {
      const dt = Math.min(50, now - last) / 1000
      last = now
      const go = !hover && !pausedRef.current && !drag && !document.querySelector('dialog[open]')
      ease += ((go ? 1 : 0) - ease) * Math.min(1, dt * 5)
      throwV *= Math.exp(-dt * 2.6)
      t += dt * ease
      if (seen) showcase.forEach((_, i) => {
        const speed = set[i][3]
        shift(i, (-speed * ease + (drag ? 0 : throwV * speed / 40)) * dt)
        items.current[i]!.style.transform = `translate3d(${pos[i].toFixed(1)}px, ${(Math.sin(t * 0.55 + i * 1.7) * 11).toFixed(1)}px, 0)`
      })
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)

    const over = (e: PointerEvent) => { if (e.pointerType === 'mouse') hover = !!(e.target as Element).closest('.float') }
    const leave = () => { hover = false }
    const focusIn = (e: FocusEvent) => {
      const b = (e.target as Element).closest<HTMLElement>('.float')
      if (!b?.matches(':focus-visible')) return
      hover = true
      // Bring an off-screen piece into the room when it is reached by keyboard.
      const i = items.current.indexOf(b as HTMLButtonElement)
      if (pos[i] < 0 || pos[i] > vw * 0.7) { const dx = vw * 0.35 - pos[i]; showcase.forEach((_, k) => shift(k, dx)) }
      el.scrollLeft = 0
    }
    const down = (e: PointerEvent) => { if (e.button === 0) { drag = { x: e.clientX, moved: 0 }; throwV = 0 } }
    const move = (e: PointerEvent) => {
      if (!drag) return
      const dx = e.clientX - drag.x
      drag.x = e.clientX
      drag.moved += Math.abs(dx)
      throwV = dx * 22
      showcase.forEach((_, i) => shift(i, dx * (0.6 + set[i][3] / 80)))
      if (drag.moved > 6) el.dataset.drag = '1'
    }
    const up = () => { drag = null; setTimeout(() => delete el.dataset.drag, 30) }
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting })
    const ro = new ResizeObserver(() => { if (el.clientWidth !== vw) place() })
    io.observe(el); ro.observe(el)
    el.addEventListener('pointerover', over); el.addEventListener('pointerleave', leave)
    el.addEventListener('focusin', focusIn); el.addEventListener('focusout', leave)
    el.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up)
    return () => {
      cancelAnimationFrame(frame); io.disconnect(); ro.disconnect()
      el.removeEventListener('pointerover', over); el.removeEventListener('pointerleave', leave)
      el.removeEventListener('focusin', focusIn); el.removeEventListener('focusout', leave)
      el.removeEventListener('pointerdown', down)
      window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up)
    }
  }, [])

  return (
    <>
      <div className="room" ref={room}>
        {showcase.map((id, i) => (
          <button key={id} type="button" className="float" ref={(b) => { items.current[i] = b }} aria-label={`View larger: ${media(id).title}`}
            onClick={() => { if (!room.current?.dataset.drag) open(showcase, i) }}>
            <span className="float-in" style={{ '--n': i } as React.CSSProperties}><Img id={id} eager={i < 6} alt="" sizes="(max-width:800px) 64vw, 33vw" /><span className="float-tag">{media(id).title}</span></span>
          </button>
        ))}
      </div>
      <button type="button" className="room-pause" aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? 'Resume movement' : 'Pause movement'}</button>
    </>
  )
}

export function Showcase() {
  const still = useReducedMotion()
  const open = useLightbox()
  return (
    <>
      <section className={`gs-room${still ? ' still' : ''}`}>
        <Ring className="gs-ring" color="var(--berry)" />
        <h1 className="gs-title"><span>Other things</span> <span>I’ve designed.</span></h1>
        {still ? (
          <div className="gs-static wrap">
            {showcase.map((id, i) => <button key={id} type="button" onClick={() => open(showcase, i)} aria-label={`View larger: ${media(id).title}`}><Img id={id} alt="" /></button>)}
          </div>
        ) : <FloatingRoom />}
      </section>

      <section className="gs-index">
        <div className="wrap">
          <div className="gs-index-head">
            <Lines className="display" lines={['Everything', 'in the room']} />
            <Reveal><p className="lead">A collection of graphic work, creative experiments and visual ideas that sit outside the main brand projects.</p></Reveal>
          </div>
          <ul>
            {showcase.map((id, i) => (
              <li key={id}><button type="button" onClick={() => open(showcase, i)}><span>{media(id).title}</span><span className="gs-peek" aria-hidden="true"><Img id={id} alt="" sizes="260px" /></span></button></li>
            ))}
          </ul>
        </div>
      </section>
      <NextProject href="#maestroville" name="Maestroville Estates" bg="#102E8A" ink="#ffffff" />
    </>
  )
}
