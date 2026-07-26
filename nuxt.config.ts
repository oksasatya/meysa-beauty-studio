// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui'
  ],

  devtools: {
    enabled: true
  },

  css: ['~/assets/css/main.css'],

  // Light-only by design, and only two semantic colors are ever used — both
  // trim a large amount of unused CSS variables from the entry stylesheet.
  ui: {
    colorMode: false,
    theme: {
      colors: ['primary', 'neutral']
    }
  },

  routeRules: {
    '/': { prerender: true },
    // Placeholder photography is swapped by filename, so keep the window short.
    '/images/**': { headers: { 'cache-control': 'public, max-age=2592000' } }
  },

  compatibilityDate: '2026-06-30',

  nitro: {
    compressPublicAssets: { gzip: true, brotli: true }
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },

  fonts: {
    // Copy is Indonesian — latin alone keeps each face well under 20 KB.
    defaults: {
      subsets: ['latin'],
      preload: true
    },
    families: [
      { name: 'Plus Jakarta Sans', provider: 'google', weights: [400, 500, 600, 700], styles: ['normal'] },
      { name: 'Cormorant Garamond', provider: 'google', weights: [500, 600], styles: ['normal', 'italic'] }
    ]
  }
})
