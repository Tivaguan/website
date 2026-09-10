import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // maplibre-gl 6 loads its web worker from a sibling file next to its own
  // module (new URL(..., import.meta.url)). Pre-bundling moves the module into
  // .vite/deps without that file, so in dev the worker 404s and the Visit map
  // never finishes loading its style. Serve it straight from node_modules.
  optimizeDeps: {
    exclude: ['maplibre-gl'],
  },
  server: {
    port: process.env.PORT ? Number(process.env.PORT) : 5173,
  },
})
