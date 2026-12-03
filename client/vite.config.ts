import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// base '/' — the site is hosted on Vercel at the domain root.
// base './' broke nested routes: on /work/:slug the browser resolved
// ./assets/... to /work/assets/... (404) and the page rendered blank.
// Absolute paths keep every route working on direct load.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
})
