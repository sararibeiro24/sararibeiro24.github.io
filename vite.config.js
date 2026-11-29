import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import * as cv from './src/constants.js'

// Publishes the CV data as /cv.json so the AI worker always reads the live content
const cvJson = {
  name: 'cv-json',
  generateBundle() {
    this.emitFile({ type: 'asset', fileName: 'cv.json', source: JSON.stringify(cv, null, 2) })
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), cvJson],
})
