import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const GATEWAY = 'https://gateway.happybush-f63e33fa.southeastasia.azurecontainerapps.io'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: GATEWAY,
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
})

