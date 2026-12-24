import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Base path matches the GitHub Pages repository name.
// When a custom domain is connected later, change base to '/'
export default defineConfig({
  plugins: [react()],
  base: '/harvest-field-school-of-evangelism/',
})
