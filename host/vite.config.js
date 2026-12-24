import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import federation from '@originjs/vite-plugin-federation'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "host",
      remotes:{
        products: "http://localhost:3001/assets/remoteEntry.js"
      },
      shared: ["react","react-dom"]
    })

  ],
server: {
    port: 3000,
    strictPort: true,
  },

  build: {
    target: "esnext",
  },
})
