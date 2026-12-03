import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// base './' so the built site works on GitHub Pages, a custom domain,
// or any static host without rewriting paths.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
