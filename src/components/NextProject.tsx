import { Arrow } from './Media'

export const NextProject = ({ href, name, bg, ink }: { href: string; name: string; bg: string; ink: string }) => (
  <nav className="next" style={{ background: bg, color: ink }} aria-label="More work">
    <a className="next-main" href={href}><span>Next project</span><strong>{name} <Arrow /></strong></a>
    <div className="next-row"><a className="text-link" href="#work">All selected work</a><a className="text-link" href="#contact">Get in touch</a></div>
  </nav>
)
