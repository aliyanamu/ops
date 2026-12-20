import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Dev serves from '/' so /ops/career/ and /ops/study/ both fall back to index.html.
// Prod (GitHub Pages) lives under /ops/; the build also copies index.html to /career/ and /study/.
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? '/ops/' : '/',
  // Build output goes to tracker/dist (Vite default), gitignored; CI deploys it to Pages.
}))
