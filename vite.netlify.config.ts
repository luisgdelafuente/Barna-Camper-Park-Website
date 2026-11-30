import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const root = dirname(fileURLToPath(import.meta.url))

/**
 * Production build of the real site (app/), separate from the Magic Patterns
 * multi-page preview build in vite.config.ts so design syncs don't clash.
 */
export default defineConfig({
  root: resolve(root, 'app'),
  publicDir: resolve(root, 'app/public'),
  plugins: [react(), tailwindcss()],
  build: {
    outDir: resolve(root, 'dist'),
    emptyOutDir: true,
  },
})
