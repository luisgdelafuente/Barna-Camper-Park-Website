import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const root = dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        "aviso-legal": resolve(root, 'pages/aviso-legal/index.html'),
        "barna-camper-park": resolve(root, 'pages/barna-camper-park/index.html'),
        "cookies": resolve(root, 'pages/cookies/index.html'),
        "faq": resolve(root, 'pages/faq/index.html'),
        "home": resolve(root, 'pages/home/index.html'),
        "instalaciones": resolve(root, 'pages/instalaciones/index.html'),
        "privacidad": resolve(root, 'pages/privacidad/index.html'),
        "reservar": resolve(root, 'pages/reservar/index.html'),
        "sobre-nosotros": resolve(root, 'pages/sobre-nosotros/index.html'),
        "tarifas": resolve(root, 'pages/tarifas/index.html'),
        "ubicaci-n": resolve(root, 'pages/ubicaci-n/index.html'),
      },
    },
  },
})
