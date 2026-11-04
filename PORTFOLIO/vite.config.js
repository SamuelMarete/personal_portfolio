import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

const page = (file) => fileURLToPath(new URL(file, import.meta.url))

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: page('./index.html'),
        webDevelopment: page('./web-development.html'),
        softwareDevelopment: page('./software-development.html'),
        hardwareMaintenance: page('./hardware-maintenance.html'),
      },
    },
  },
})