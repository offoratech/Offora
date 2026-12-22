import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // offoratech.com serves from the root. The GitHub Pages workflow sets
  // SITE_BASE=/Offora/ because it serves at offoratech.github.io/Offora/
  base: process.env.SITE_BASE ?? '/',
  plugins: [react(), tailwindcss()],
})
