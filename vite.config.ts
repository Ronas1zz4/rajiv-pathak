import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // Modern browsers only (the site already relies on :has(), color-mix, @property) — skips needless transpiling.
    target: 'es2022',
    cssTarget: ['chrome111', 'safari16.4', 'firefox121'],
    // Keep images as cacheable files; only tiny SVGs are worth inlining.
    assetsInlineLimit: (file) => (file.endsWith('.svg') ? undefined : false),
  },
})
