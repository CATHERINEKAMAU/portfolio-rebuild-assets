import { createContext, useCallback, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { media, type MediaId } from '../content/media'

export function Img({ id, sizes = '(max-width: 800px) 90vw, 45vw', eager, className, alt }: {
  id: MediaId; sizes?: string; eager?: boolean; className?: string; alt?: string
}) {
  const m = media(id)
  return (
    <img className={className} src={m.src} srcSet={`${m.small} ${Math.min(640, m.w)}w, ${m.src} ${m.w}w`} sizes={sizes}
      width={m.w} height={m.h} alt={alt ?? m.alt} loading={eager ? 'eager' : 'lazy'} decoding="async" draggable={false} />
  )
}

type Open = (ids: MediaId[], index: number) => void
const Ctx = createContext<Open>(() => {})
export const useLightbox = () => useContext(Ctx)

/** A piece of work that opens in the larger view. `set` is what the arrows step through. */
export function Piece({ id, set, sizes, className = '', style, caption, eager }: {
  id: MediaId; set: MediaId[]; sizes?: string; className?: string; style?: CSSProperties; caption?: ReactNode; eager?: boolean
}) {
  const open = useLightbox()
  const m = media(id)
  return (
    <figure className={`piece ${className}`} style={style}>
      <button type="button" onClick={() => open(set, set.indexOf(id))} aria-label={`View larger: ${m.title}`}>
        <Img id={id} sizes={sizes} eager={eager} />
        <span className="piece-tag" aria-hidden="true">View larger</span>
      </button>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}

export function LightboxProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [state, setState] = useState<{ ids: MediaId[]; i: number } | null>(null)
  const open = useCallback<Open>((ids, i) => setState({ ids, i: Math.max(0, i) }), [])
  const close = () => dialog.current?.close()
  const step = (n: number) => setState((s) => s && { ...s, i: (s.i + n + s.ids.length) % s.ids.length })

  useEffect(() => {
    const d = dialog.current
    if (state && d && !d.open) {
      d.showModal()
      document.documentElement.style.overflow = 'hidden'
    }
  }, [state])
  useEffect(() => {
    const leave = () => dialog.current?.close()
    window.addEventListener('hashchange', leave)
    return () => window.removeEventListener('hashchange', leave)
  }, [])

  const m = state && media(state.ids[state.i])
  return (
    <Ctx.Provider value={open}>
      {children}
      <dialog ref={dialog} className="lightbox" aria-label="Larger view"
        onClose={() => { document.documentElement.style.overflow = ''; setState(null) }}
        onClick={(e) => { if (!(e.target as Element).closest('button, img, p')) close() }}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }}>
        {m && state && (
          <>
            <img key={m.src} src={m.src} width={m.w} height={m.h} alt={m.alt} className={m.h / m.w > 2 ? 'tall' : ''} />
            <div className="lightbox-bar">
              <p aria-live="polite"><strong>{m.title}</strong><span className="mono">{state.i + 1} / {state.ids.length}</span></p>
              <span>
                {state.ids.length > 1 && <>
                  <button type="button" className="round" onClick={() => step(-1)} aria-label="Previous"><Arrow back /></button>
                  <button type="button" className="round" onClick={() => step(1)} aria-label="Next"><Arrow /></button>
                </>}
                <button type="button" className="round close" onClick={close} aria-label="Close">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
                </button>
              </span>
            </div>
          </>
        )}
      </dialog>
    </Ctx.Provider>
  )
}

export const Arrow = ({ back }: { back?: boolean }) => (
  <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true" style={back ? { transform: 'scaleX(-1)' } : undefined}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
)

/** Swipeable post inside a phone. Native scrolling, so touch, trackpad and keyboard all work. */
export function PhoneCarousel({ ids, label, className = '', style }: { ids: MediaId[]; label: string; className?: string; style?: CSSProperties }) {
  const track = useRef<HTMLDivElement>(null)
  const [i, setI] = useState(0)
  const go = (n: number) => {
    const t = track.current
    if (t) t.scrollTo({ left: Math.max(0, Math.min(ids.length - 1, n)) * t.clientWidth, behavior: 'smooth' })
  }
  const first = media(ids[0])
  return (
    <div className={`phone ${className}`} style={style} role="group" aria-roledescription="carousel" aria-label={label}>
      <div className="phone-screen">
        <div className="phone-head">
          <img src="./media/cc-logo-sm.webp" alt="" width="30" height="30" loading="lazy" /><span>The Court Crystals</span>
        </div>
        <div className="phone-track" ref={track} tabIndex={0} aria-label={`${label}, slides`}
          style={{ aspectRatio: `${first.w} / ${first.h}` }}
          onScroll={(e) => setI(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1) }
            if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1) }
          }}>
          {ids.map((id) => <Img key={id} id={id} sizes="340px" />)}
        </div>
        <div className="phone-foot">
          <button type="button" className="round" onClick={() => go(i - 1)} disabled={i === 0} aria-label="Previous slide"><Arrow back /></button>
          <span className="dots" aria-hidden="true">{ids.map((id, n) => <i key={id} className={n === i ? 'on' : ''} />)}</span>
          <button type="button" className="round" onClick={() => go(i + 1)} disabled={i === ids.length - 1} aria-label="Next slide"><Arrow /></button>
        </div>
      </div>
    </div>
  )
}
