import { useEffect, useState } from 'react'
import { sections } from '../content/site'

export function Nav() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) setActive((e.target as HTMLElement).dataset.nav!) }),
      { rootMargin: '-40% 0px -59% 0px' },
    )
    document.querySelectorAll('[data-nav]').forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    if (!open) return
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [open])
  return (
    <header className={`nav${open ? ' open' : ''}`}>
      <div className="wrap">
        <a className="nav-name" href="#home" onClick={() => setOpen(false)}>Catherine Kamau</a>
        <button type="button" className="nav-toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        <nav id="menu" aria-label="Main">
          {sections.map((s) => <a key={s.id} href={`#${s.id}`} aria-current={active === s.id ? 'location' : undefined} onClick={() => setOpen(false)}>{s.label}</a>)}
        </nav>
      </div>
    </header>
  )
}
