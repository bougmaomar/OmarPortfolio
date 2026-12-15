export default defineNuxtConfig({
  ssr: true,
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  // Static generation for Cloudflare Pages: prerender every locale route to
  // plain HTML. No server runtime needed — output lands in .output/public.
  nitro: {
    preset: 'static',
    prerender: {
      crawlLinks: true,
      // Trailing-slash form everywhere: Cloudflare Pages 308-redirects /x to /x/.
      routes: ['/', '/en/', '/ar/', '/pricing/', '/en/pricing/', '/ar/pricing/', '/about/', '/en/about/', '/ar/about/', '/sitemap.xml', '/robots.txt'],
      failOnError: false,
    },
  },
  // Canonical site URL — used for canonical tags, hreflang, sitemap, JSON-LD.
  // Override per-environment with NUXT_PUBLIC_SITE_URL (e.g. in Cloudflare Pages).
  runtimeConfig: {
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://omarbougma.com',
      // Web3Forms access key for the contact form (public by design; it only
      // lets the form send to the inbox it was created for). Set at build time.
      web3formsKey: process.env.NUXT_PUBLIC_WEB3FORMS_KEY || '',
    },
  },
  // Every <NuxtLink> gets a trailing slash, matching the canonical URLs and the
  // host's redirects, so internal links never go through a redirect.
  experimental: {
    defaults: { nuxtLink: { trailingSlash: 'append' } },
  },
  modules: ['@nuxtjs/i18n'],
  i18n: {
    defaultLocale: 'fr',
    strategy: 'prefix_except_default',
    // No auto-redirect based on browser language: with static hosting the
    // switch happens client-side after load, which briefly mixes locales in
    // the lazy-hydrated sections. Visitors choose via the language switcher;
    // search engines get the right locale from hreflang.
    detectBrowserLanguage: false,
    baseUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://omarbougma.com',
    locales: [
      { code: 'fr', language: 'fr-FR', name: 'Français', dir: 'ltr', file: 'fr.json' },
      { code: 'en', language: 'en-US', name: 'English', dir: 'ltr', file: 'en.json' },
      { code: 'ar', language: 'ar', name: 'العربية', dir: 'rtl', file: 'ar.json' },
    ],
    langDir: 'locales',
    compilation: {
      strictMessage: false,
      escapeHtml: false,
    },
  },
  app: {
    head: {
      htmlAttrs: {},
      // Title + description + OG/Twitter/canonical/hreflang/JSON-LD are set
      // per-locale in app/pages/index.vue. This title is only a fallback.
      title: 'Omar Bougma - Software Developer, Marrakesh',
      meta: [
        { name: 'theme-color', content: '#173A33' },
        { name: 'format-detection', content: 'telephone=no' }
      ],
      // Google Analytics (gtag.js) — loaded on every page and locale.
      script: [
        { src: 'https://www.googletagmanager.com/gtag/js?id=G-MWS31Q93HB', async: true },
        {
          innerHTML:
            "window.dataLayer = window.dataLayer || [];" +
            "function gtag(){dataLayer.push(arguments);}" +
            "gtag('js', new Date());" +
            "gtag('config', 'G-MWS31Q93HB');",
        },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/favicon-96x96.png' },
        { rel: 'icon', type: 'image/png', sizes: '48x48', href: '/favicon-48x48.png' },
        { rel: 'shortcut icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;1,9..144,400;1,9..144,500&family=Inter:wght@400;500;600&family=Cairo:wght@400;500;600;700&display=swap'
        }
      ]
    }
  },
  css: ['~/assets/css/main.css']
})
