import { useEffect } from 'react'
import { motion, MotionConfig, useReducedMotion } from 'framer-motion'
import { LightboxProvider } from './components/Media'
import { Nav } from './components/Nav'
import { Scallop } from './components/Motifs'
import { CourtCrystals } from './pages/CourtCrystals'
import { Home } from './pages/Home'
import { Maestroville } from './pages/Maestroville'
import { Showcase } from './pages/Showcase'
import { Solform } from './pages/Solform'
import { useRoute, type View } from './router'

const views: Record<View, { page: () => React.JSX.Element; title: string; curtain: string }> = {
  home: { page: Home, title: 'Catherine Kamau | Social Media & Digital Marketing', curtain: '#F8DDE3' },
  maestroville: { page: Maestroville, title: 'Maestroville Estates | Catherine Kamau', curtain: '#102E8A' },
  'court-crystals': { page: CourtCrystals, title: 'The Court Crystals | Catherine Kamau', curtain: '#8FD3F0' },
  solform: { page: Solform, title: 'Solform | Catherine Kamau', curtain: '#EF9F27' },
  showcase: { page: Showcase, title: 'Graphic Showcase | Catherine Kamau', curtain: '#F07855' },
}

export function App() {
  const view = useRoute()
  const still = useReducedMotion()
  const { page: Page, title, curtain } = views[view]
  useEffect(() => { document.title = title }, [title])

  return (
    <MotionConfig reducedMotion="user">
      <LightboxProvider>
        <a className="skip" href="#content" onClick={(e) => { e.preventDefault(); document.getElementById('content')?.focus() }}>Skip to content</a>
        <Nav view={view} />
        <main id="content" tabIndex={-1} key={view} className={`view-${view}`}><Page /></main>
        {!still && (
          <motion.div key={`c-${view}`} className="curtain" style={{ background: curtain }} aria-hidden="true"
            initial={{ y: '0%' }} animate={{ y: '-115%' }} transition={{ duration: 0.75, delay: 0.05, ease: [0.7, 0, 0.2, 1] }}>
            <Scallop color={curtain} />
          </motion.div>
        )}
      </LightboxProvider>
    </MotionConfig>
  )
}
