import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        //backend server address
        target: 'https://multi-tenant-feature-flag-managemen-coral.vercel.app/',
        changeOrigin: true,
      },
    },
  },
})
