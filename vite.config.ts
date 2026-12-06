import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  // Relative base so the static build works from any folder or preview host.
  base: './',
  plugins: [react(), tailwindcss()],
})
