import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      usePolling: true,   // ← Это заставляет Vite "опрашивать" файлы каждые ~100мс
      interval: 100       // ← Можно указать интервал явно
    }
  }
})
