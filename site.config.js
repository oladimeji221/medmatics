// ─────────────────────────────────────────────────────────────────────────────
//  Site-wide settings used for SEO, social sharing and structured data.
//
//  ► When the domain is ready, set siteUrl (no trailing slash), e.g.
//      siteUrl: 'https://www.medmatics.org',
//    then rebuild. Canonical URLs, og:url, absolute share-image URLs and
//    sitemap.xml are only generated once this is filled in.
// ─────────────────────────────────────────────────────────────────────────────
export default {
  siteUrl: 'https://medmaticsprisoninitiative.com',

  name: 'Medmatics Prisons Initiative',
  shortName: 'Medmatics',
  tagline: 'Every young life deserves another chance.',
  description:
    'A non-governmental organisation supporting, empowering and restoring hope to children and young people in correctional facilities in Nigeria.',
  locale: 'en_GB',
  phone: '+44 7858 317108',
  phoneE164: '+447858317108',
  areaServed: 'Nigeria',
  themeColor: '#0B4A88',
  ogImage: '/og-image.jpg', // 1200×630, lives in /public
  ogImageAlt: 'Medmatics Prisons Initiative — Every young life deserves another chance.',
  // Add social profiles here when available (used in structured data):
  sameAs: [],
}
