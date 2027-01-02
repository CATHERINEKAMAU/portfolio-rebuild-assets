import { useEffect, useState } from 'react'
import { sections } from '../content/site'
import type { View } from '../router'
import { Flower } from './Motifs'

export function Nav({ view }: { view: View }) {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(false)
    if (view !== 'home') { setActive('work'); return }
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) setActive((e.target as HTMLElement).dataset.nav ?? e.target.id) }),
      { rootMargin: '-45% 0px -54% 0px' },
    )
    document.querySelectorAll('main section[id], main section[data-nav]').forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [view])

  useEffect(() => {
    if (!open) return
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.documentElement.style.overflow = 'hidden'
    window.addEventListener('keydown', esc)
    return () => { document.documentElement.style.overflow = ''; window.removeEventListener('keydown', esc) }
  }, [open])

  return (
    <header className={`nav${open ? ' open' : ''}`}>
      <a className="nav-mark" href="#home" aria-label="Catherine Kamau, home" onClick={() => setOpen(false)}><Flower /><span>CK</span></a>
      <button type="button" className="nav-toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      <nav id="menu" aria-label="Main">
        {sections.map((s) => (
          <a key={s.id} href={`#${s.id}`} className={active === s.id ? 'on' : ''}
            aria-current={active === s.id ? (view === 'home' ? 'location' : 'true') : undefined} onClick={() => setOpen(false)}>
            <Flower />{s.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
