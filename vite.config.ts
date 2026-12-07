import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  // No GitHub Pages o projeto vive em /Debora-Marques/; no dev local fica na raiz.
  base: command === 'build' ? '/Debora-Marques/' : '/',
  plugins: [react()],
}))
