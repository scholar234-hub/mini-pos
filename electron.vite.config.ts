import { resolve } from 'path'
import { defineConfig } from 'electron-vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  main: {},
  preload: {},
  renderer: {
    publicDir: resolve('resources'),
    optimizeDeps: {
      include: [
        'react',
        'react-dom',
        '@mui/material',
        '@mui/system',
        '@mui/icons-material',
        '@mui/x-data-grid',
        '@refinedev/core',
        '@refinedev/mui',
        'i18next',
        'react-i18next',
        'react-router-dom'
      ]
    },
    resolve: {
      alias: {
        '@renderer': resolve('src/renderer/src'),
        '@components': resolve('src/renderer/components'),
        '@shared': resolve('src/shared'),
        '@': resolve('src/renderer/src')
      },
      dedupe: ['react', 'react-dom']
    },
    plugins: [react(), tailwindcss()]
  }
})
