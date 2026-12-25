import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1]
const defaultBase = process.env.GITHUB_ACTIONS && repoName ? `/${repoName}/` : '/'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // BASE_PATH bisa di-set manual (mis. '/' untuk custom domain).
  base: process.env.BASE_PATH || defaultBase,
  build: {
    target: 'es2020',
    rollupOptions: {
      output: {
        // Pisahkan React dari kode aplikasi agar cache vendor lebih awet.
        manualChunks(id) {
          if (
            id.includes('node_modules/react/') ||
            id.includes('node_modules/react-dom/') ||
            id.includes('node_modules/scheduler/')
          ) {
            return 'react-vendor'
          }
          return undefined
        },
      },
    },
  },
})
