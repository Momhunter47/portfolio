import { defineConfig } from 'vite'

export default defineConfig({
  // Build options
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    // Copy assets preserving structure
    copyPublicDir: false
  },
  
  // Server options
  server: {
    port: 3000,
    open: true
  }
})

