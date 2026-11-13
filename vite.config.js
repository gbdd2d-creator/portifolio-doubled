import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' garante que funcione em qualquer host (GitHub Pages, Vercel, Netlify, abrir local)
export default defineConfig({
  plugins: [react()],
  base: './',
})
