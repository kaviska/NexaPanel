import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // @nexapanel resolves directly to the library source — no build step needed
      '@nexapanel': path.resolve(__dirname, '../library/src'),
    },
    // Force shared packages to always resolve from sample-app/node_modules.
    // Without this, Rolldown can't find 'react' when it processes library files
    // that live outside the project root.
    dedupe: [
      'react',
      'react-dom',
      '@mui/material',
      '@mui/icons-material',
      '@emotion/react',
      '@emotion/styled',
    ],
  },
})
