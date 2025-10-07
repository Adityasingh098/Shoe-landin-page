import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',   // 🔥 allows access from mobile or same Wi-Fi devices
    port: 5173,        // (optional) specify port if you want fixed one
  },
})
