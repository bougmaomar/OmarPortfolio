// schema.org ProfessionalService for the business behind the site. Shown on
// every page so Google can tie each page to the same business (name, phone,
// city, service area, price range). `@id` lets other blocks point at it.
export function businessSchema(siteUrl) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': siteUrl + '/#business',
    name: 'Omar Bougma',
    url: siteUrl + '/',
    image: siteUrl + '/og-image.jpg',
    logo: siteUrl + '/icon-512.png',
    description:
      'Création de sites web, applications, automatisation, hébergement et maintenance pour petites entreprises.',
    telephone: '+212629071889',
    email: 'contact@omarbougma.com',
    address: { '@type': 'PostalAddress', addressCountry: 'MA' },
    areaServed: { '@type': 'Country', name: 'Morocco' },
    priceRange: '2000-10000 MAD',
    founder: { '@id': siteUrl + '/#person' },
  }
}
