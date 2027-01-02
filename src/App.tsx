import { useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import { LightboxProvider } from './components/Media'
import { Nav } from './components/Nav'
import { Article } from './sections/Article'
import { Contact, Footer } from './sections/Contact'
import { About, Experience, Process } from './sections/Profile'
import { Hero } from './sections/Hero'
import { Showcase } from './sections/Showcase'
import { CourtCrystals, Maestroville, Solform, WorkIntro } from './sections/Work'

/** One continuous page. Every menu item and project link is a plain anchor. */
export function App() {
  useEffect(() => {
    // The page is drawn after load, so a shared #link has to be followed by hand once.
    const id = location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])
  return (
    <MotionConfig reducedMotion="user">
      <LightboxProvider>
        <a className="skip" href="#work">Skip to work</a>
        <Nav />
        <main>
          <Hero /><WorkIntro /><Maestroville /><CourtCrystals /><Solform /><Showcase />
          <Process /><About /><Experience />
        </main>
        <div className="end"><div className="sheet"><Contact /><Footer /></div></div>
        <Article />
      </LightboxProvider>
    </MotionConfig>
  )
}
