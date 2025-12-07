
// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,           // listen on all network interfaces (0.0.0.0)
    port: 5173,           // fixed port
    strictPort: true,     // avoid random port if 5173 is taken
  }
})

