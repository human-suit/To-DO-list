import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative base keeps built assets working on GitHub Pages, Netlify and Render
// without hardcoding a repository name.
export default defineConfig({
  base: './',
  plugins: [react()],
})
