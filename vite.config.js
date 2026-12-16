import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Transactions are saved in localStorage, which is tied to the exact
  // origin (port included). Keep the port fixed so saved data stays reachable.
  server: { port: 5173, strictPort: true },
})
