import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // three.js (~540 kB) is lazy-loaded in its own chunk for the hero backdrop.
    chunkSizeWarningLimit: 600,
  },
})
