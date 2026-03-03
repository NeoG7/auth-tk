import { defineConfig } from 'vite' // Vite-ийн defineConfig функц
import react from '@vitejs/plugin-react' // React plugin Vite-д ашиглах

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()], // plugin-уудыг жагсаах
})
