import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({
  // O repositório é publicado em github.io/prototipo_ecoponto/
  base: '/prototipo_ecoponto/',
  plugins: [react()]
})
