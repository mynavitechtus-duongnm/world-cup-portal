import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  return {
    base: mode === 'production' ? '/world-cup-portal/' : '/',
    plugins: [
      react(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: ['favicon.svg', 'icons.svg', 'apple-touch-icon-180x180.png'],
        manifest: {
          name: 'FIFA World Cup 2026 Portal',
          short_name: 'World Cup Portal',
          description: 'Cổng thông tin FIFA World Cup 2026. Cập nhật lịch thi đấu, kết quả tỷ số trực tuyến, sơ đồ đội hình dự kiến & chính thức và tin tức thể thao.',
          theme_color: '#060908',
          background_color: '#060908',
          display: 'standalone',
          orientation: 'portrait',
          start_url: '.',
          scope: '.',
          icons: [
            {
              src: 'pwa-64x64.png',
              sizes: '64x64',
              type: 'image/png'
            },
            {
              src: 'pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png'
            },
            {
              src: 'pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any'
            },
            {
              src: 'maskable-icon-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable'
            }
          ]
        },
        workbox: {
          globPatterns: ['**/*.{js,css,html,ico,png,svg}'],
          runtimeCaching: [
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-stylesheets',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365
                }
              }
            },
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-webfonts',
                expiration: {
                  maxEntries: 30,
                  maxAgeSeconds: 60 * 60 * 24 * 365
                }
              }
            },
            {
              urlPattern: /^https:\/\/corsproxy\.io\/.*/i,
              handler: 'NetworkFirst',
              options: {
                cacheName: 'world-cup-api-cache',
                expiration: {
                  maxEntries: 50,
                  maxAgeSeconds: 60 * 5
                },
                networkTimeoutSeconds: 10
              }
            },
            {
              urlPattern: /^https:\/\/api\.rss2json\.com\/.*/i,
              handler: 'NetworkFirst',
              options: {
                cacheName: 'world-cup-news-cache',
                expiration: {
                  maxEntries: 20,
                  maxAgeSeconds: 60 * 15
                },
                networkTimeoutSeconds: 10
              }
            }
          ]
        }
      })
    ],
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
