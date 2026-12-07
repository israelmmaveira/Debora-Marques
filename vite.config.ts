import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  // No GitHub Pages o projeto vive em /Debora-Marques/; no dev local fica na raiz.
  // VITE_BASE permite gerar o build para outro caminho (ex.: "/" na hospedagem local).
  base: process.env.VITE_BASE ?? (command === 'build' ? '/Debora-Marques/' : '/'),
  plugins: [react()],
}))
