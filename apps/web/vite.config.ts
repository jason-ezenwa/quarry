/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { minimal2023Preset } from '@vite-pwa/assets-generator/config'
import path from 'node:path'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// Integration tests live in an `__integration__/` folder inside the module
// they cover, matching the server's layout.
const INTEGRATION_DIRS = 'src/**/__integration__/**'

// The installed app's splash, title bar and icon tiles: the app's ground (--panel in index.css), so opening it doesn't flash.
const APP_GROUND = '#f9f7f3'

// Installable app: manifest, icons drawn from the favicon at build time, and a service worker that keeps the shell
// so it opens offline. Nothing from the API is cached; a new version applies on the next open.
const pwa = VitePWA({
  registerType: 'autoUpdate',
  injectRegister: 'script-defer',
  pwaAssets: {
    image: 'public/favicon.svg',
    // Home screens crop and round these, so the mark sits on the ground with room around it.
    preset: {
      ...minimal2023Preset,
      maskable: { ...minimal2023Preset.maskable, resizeOptions: { background: APP_GROUND } },
      apple: { ...minimal2023Preset.apple, resizeOptions: { background: APP_GROUND } },
    },
  },
  manifest: {
    id: '/',
    name: 'Quarry',
    short_name: 'Quarry',
    description: 'Wren manages and tailors your job applications, then helps you prepare with mock interviews.',
    start_url: '/home',
    scope: '/',
    display: 'standalone',
    background_color: APP_GROUND,
    theme_color: APP_GROUND,
  },
  workbox: {
    // A new version takes over as soon as it's installed. The plugin only sets these for its own 'auto' register
    // script, so without them an update waits until every tab is closed, which a refresh never does.
    skipWaiting: true,
    clientsClaim: true,
    globPatterns: ['**/*.{js,css,html,svg,png,ico,woff2}'],
    // Every app route opens the cached shell. A dev proxy may serve the API on this origin, which never gets it.
    navigateFallback: '/index.html',
    navigateFallbackDenylist: [/^\/api\//],
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), pwa],
  resolve: {
    alias: { '@': path.resolve(import.meta.dirname, 'src') },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['src/test/setup.ts'],
    // Behind UTC, so a date read in local time shows the day before.
    env: { TZ: 'America/Los_Angeles' },
    projects: [
      {
        extends: true,
        test: {
          name: 'unit',
          include: ['src/**/*.test.{ts,tsx}'],
          exclude: [INTEGRATION_DIRS],
        },
      },
      {
        extends: true,
        test: {
          name: 'integration',
          include: [`${INTEGRATION_DIRS}/*.integration.test.{ts,tsx}`],
          setupFiles: ['src/test/integration/setup.ts'],
        },
      },
    ],
  },
})
