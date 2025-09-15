import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5174,
    strictPort: true,
    cors: true,
    allowedHosts: 'all',
    hmr: {
      host: '0.0.0.0',
      port: 5174
    }
  },
  define: {
    'process.env.DANGEROUSLY_DISABLE_HOST_CHECK': '"true"'
  }
})
