import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    fs: {
      // The world generator lives one level up, outside the Vite root
      allow: ['..'],
    },
  },
})
