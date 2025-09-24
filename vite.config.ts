import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      usePolling: true,
    },
  },
  root: './',
  publicDir: './src/assets',
  build: {
    target: "esnext",
    rollupOptions: {
    plugins: [
    ],
    },
    outDir: 'dist',
    chunkSizeWarningLimit: 3600
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'), // Configura el alias @ para apuntar a src
    },
  },
})
