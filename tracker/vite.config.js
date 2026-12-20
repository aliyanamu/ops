import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Dev serves from '/' so both /career-ops/ and /study-ops/ fall back to index.html.
// Prod (GitHub Pages) lives under /career-ops/; the build also copies index.html to /study-ops/.
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? '/career-ops/' : '/',
  // Build output goes to tracker/dist (Vite default), gitignored; CI deploys it to Pages.
}))
