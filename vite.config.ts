import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// A relative base keeps every asset path working on GitHub Pages whatever the
// repository is called, and on a custom domain.
export default defineConfig({
  base: './',
  plugins: [react()],
})
