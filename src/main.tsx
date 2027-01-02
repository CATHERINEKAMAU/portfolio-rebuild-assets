import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/yeseva-one/latin-400.css'
import '@fontsource/shrikhand/latin-400.css'
import '@fontsource-variable/urbanist/index.css'
import './styles.css'
import { App } from './App'

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
