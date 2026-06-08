import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  return {
    base: mode === 'production' ? '/world-cup-portal/' : '/',
    plugins: [react()],
    server: {
      proxy: {
        '/api-worldcup': {
          target: 'https://worldcup26.ir',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api-worldcup/, '')
        }
      }
    }
  };
})
