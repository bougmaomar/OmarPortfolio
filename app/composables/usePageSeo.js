// Per-locale head for a subpage: lang/dir, title, description, canonical,
// hreflang alternates, and OG/Twitter cards. `path` is the unprefixed route
// (e.g. '/pricing'); French is the default locale and carries no prefix.
// URLs always end in a slash: the host 308-redirects /pricing to /pricing/.
// Also adds JSON-LD: the business (ProfessionalService) and a breadcrumb.
export function usePageSeo({ path, titleKey, descriptionKey }) {
  const { locale, locales, t } = useI18n()
  const config = useRuntimeConfig()

  const siteUrl = String(config.public.siteUrl || '').replace(/\/$/, '')
  const ogImage = siteUrl + '/og-image.jpg'
  const ogLocale = { en: 'en_US', fr: 'fr_FR', ar: 'ar_MA' }

  const currentLocale = computed(() =>
    locales.value.find(l => l.code === locale.value)
  )

  const slashed = path.endsWith('/') ? path : path + '/'
  const pathFor = (code) => (code === 'fr' ? slashed : `/${code}${slashed}`)
  const homeFor = (code) => (code === 'fr' ? '/' : `/${code}/`)
  const breadcrumb = computed(() => ({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Omar Bougma', item: siteUrl + homeFor(locale.value) },
      { '@type': 'ListItem', position: 2, name: t(titleKey), item: canonical.value },
    ],
  }))
  const canonical = computed(() => siteUrl + pathFor(locale.value))

  useHead(() => ({
    htmlAttrs: {
      lang: locale.value,
      dir: currentLocale.value?.dir ?? 'ltr',
    },
    title: t(titleKey),
    link: [
      { rel: 'canonical', href: canonical.value },
      ...locales.value.map(l => ({
        rel: 'alternate',
        hreflang: l.language,
        href: siteUrl + pathFor(l.code),
      })),
      { rel: 'alternate', hreflang: 'x-default', href: siteUrl + slashed },
    ],
    script: [
      { type: 'application/ld+json', innerHTML: JSON.stringify(businessSchema(siteUrl)) },
      { type: 'application/ld+json', innerHTML: JSON.stringify(breadcrumb.value) },
    ],
    meta: [
      { name: 'description', content: t(descriptionKey) },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'Omar Bougma' },
      { property: 'og:title', content: t(titleKey) },
      { property: 'og:description', content: t(descriptionKey) },
      { property: 'og:url', content: canonical.value },
      { property: 'og:image', content: ogImage },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: t(titleKey) },
      { property: 'og:locale', content: ogLocale[locale.value] || 'fr_FR' },
      ...locales.value
        .filter(l => l.code !== locale.value)
        .map(l => ({ property: 'og:locale:alternate', content: ogLocale[l.code] })),
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: t(titleKey) },
      { name: 'twitter:description', content: t(descriptionKey) },
      { name: 'twitter:image', content: ogImage },
    ],
  }))
}
