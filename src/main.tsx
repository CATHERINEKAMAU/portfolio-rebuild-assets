import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/bebas-neue/400.css'
import '@fontsource-variable/league-spartan/index.css'
import '@fontsource-variable/dm-sans/index.css'
import '@fontsource/space-mono/400.css'
import './styles/base.css'
import './styles/home.css'
import './styles/cases.css'
import './styles/showcase.css'
import { App } from './App'

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
