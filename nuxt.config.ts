// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxt/image', '@nuxt/ui'],
  // Default new visitors to dark mode. A saved choice (localStorage via
  // UColorModeButton) always wins over this preference.
  colorMode: {
    preference: 'dark'
  },
  css: ['~/assets/css/main.css'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true }
})