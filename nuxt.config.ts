// https://nuxt.com/docs/api/configuration/nuxt-config

import { resolve } from 'path'
import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui'
  ],

  devtools: {
    enabled: true
  },

  css: ['~/assets/css/main.css'],

  alias: {
    '@': resolve(__dirname, 'app'),
    '@components': resolve(__dirname, 'app/components'),
    '@composables': resolve(__dirname, 'app/composables'),
    '@stores': resolve(__dirname, 'app/stores'),
    '@utils': resolve(__dirname, 'app/utils'),
    '@styles': resolve(__dirname, 'app/styles'),
    '@assets': resolve(__dirname, 'app/assets'),
    '@types': resolve(__dirname, 'app/types')
  },

  imports: {
    dirs: [
      'app/composables',
      'app/composables/**',
      'app/stores',
      'app/stores/**',
      'app/utils',
      'app/utils/**'
    ]
  },

  runtimeConfig: {
    geminiApiKey: process.env.NUXT_GEMINI_API_KEY,
    public: {
      // supabaseUrl: process.env.SUPABASE_URL
    }
  },

  routeRules: {
    '/': { prerender: true }
  },

  compatibilityDate: '2025-01-15'

})
