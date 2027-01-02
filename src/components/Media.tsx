import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { useReducedMotion } from 'framer-motion'
import { media, type MediaId } from '../content/media'
import { Arrow } from './Bits'

export function Img({ id, sizes = '300px', alt, eager }: { id: MediaId; sizes?: string; alt?: string; eager?: boolean }) {
  const m = media(id)
  return <img src={m.src} srcSet={`${m.small} ${Math.min(640, m.w)}w, ${m.src} ${m.w}w`} sizes={sizes} width={m.w} height={m.h}
    alt={alt ?? m.alt} loading={eager ? 'eager' : 'lazy'} decoding="async" draggable={false} />
}

const Ctx = createContext<(ids: MediaId[], i: number, file?: string) => void>(() => {})
export const useLightbox = () => useContext(Ctx)

/** A small piece of work that opens larger. */
export function Piece({ id, set, sizes, className = '' }: { id: MediaId; set: MediaId[]; sizes?: string; className?: string }) {
  const open = useLightbox()
  return <button type="button" className={`piece ${className}`} onClick={() => open(set, set.indexOf(id))} aria-label={`View larger: ${media(id).title}`}><Img id={id} sizes={sizes} /></button>
}

export function LightboxProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [state, setState] = useState<{ ids: MediaId[]; i: number; file?: string } | null>(null)
  const open = useCallback((ids: MediaId[], i: number, file?: string) => setState({ ids, i: Math.max(0, i), file }), [])
  const step = (n: number) => setState((s) => s && { ...s, i: (s.i + n + s.ids.length) % s.ids.length })
  const close = () => dialog.current?.close()
  useEffect(() => { if (state && !dialog.current!.open) { dialog.current!.showModal(); document.documentElement.style.overflow = 'hidden' } }, [state])
  const m = state && media(state.ids[state.i])
  return (
    <Ctx.Provider value={open}>
      {children}
      <dialog ref={dialog} className="lightbox" aria-label="Larger view" onClose={() => { document.documentElement.style.overflow = ''; setState(null) }}
        onClick={(e) => { if (!(e.target as Element).closest('button, img, a')) close() }}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }}>
        {m && <>
          <img key={m.src} src={m.src} width={m.w} height={m.h} alt={m.alt} className={m.h / m.w > 2 ? 'tall' : state.ids[0] === 'cv-page' ? 'tall paper' : ''} />
          <div className="lightbox-bar">
            {state.file && <a className="btn" href={state.file} download>Download</a>}
            {state.ids.length > 1 && <><button type="button" className="round" onClick={() => step(-1)} aria-label="Previous"><Arrow back /></button>
            <button type="button" className="round" onClick={() => step(1)}  aria-label="Next"><Arrow /></button></>}
            <button type="button" className="btn" onClick={close}>Close</button>
          </div>
        </>}
      </dialog>
    </Ctx.Provider>
  )
}

/** A stack of polaroids that deals itself, in order. Pauses under the pointer; the button stops it. */
export function PolaroidDeck({ ids, label, every = 2600 }: { ids: MediaId[]; label: string; every?: number }) {
  const [at, setAt] = useState(0)
  const still = useReducedMotion()
  const [stopped, setStopped] = useState(false)
  const [hover, setHover] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const [seen, setSeen] = useState(false)
  const paused = stopped || hover || !seen || !!still
  const n = ids.length
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.3 })
    io.observe(box.current!)
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setAt((a) => (a + 1) % n), every)
    return () => clearInterval(t)
  }, [paused, n, every])
  const first = media(ids[0])
  return (
    <div className="deck" ref={box} role="group" aria-roledescription="carousel" aria-label={label}>
      <div className="deck-stack" style={{ aspectRatio: `${first.w} / ${first.h * 1.14}` }} onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(true)} onPointerLeave={() => setHover(false)}>
        {ids.map((id, i) => {
          const p = (i - at + n) % n
          return <div key={id} className={`polaroid ${p === n - 1 ? 'gone' : `p${Math.min(p, 3)}`}`} aria-hidden={p !== 0} style={{ zIndex: p === n - 1 ? n + 1 : n - p }}>
            <span style={{ aspectRatio: `${first.w} / ${first.h}` }}><Img id={id} sizes="280px" /></span></div>
        })}
      </div>
      <div className="deck-bar">
        <button type="button" onClick={() => setAt((at - 1 + n) % n)} aria-label="Previous slide"><Arrow back /></button>
        {!still && <button type="button" onClick={() => setStopped(!stopped)}>{stopped ? 'Play' : 'Pause'}</button>}
        <button type="button" onClick={() => setAt((at + 1) % n)} aria-label="Next slide"><Arrow /></button>
      </div>
    </div>
  )
}
