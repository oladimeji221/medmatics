// Per-page SEO. Shared by the app (runtime <head> updates) and scripts/seo-build.mjs
// (static per-page HTML, sitemap, robots) — keep it plain JS with no Vite-only imports.
import site from '../site.config.js'

export { site }

export const pages = [
  {
    path: '/',
    name: 'home',
    title: 'Medmatics Prisons Initiative | Hope for Young People in Custody',
    description:
      'Medmatics Prisons Initiative is an NGO supporting, empowering and restoring hope to children and young people in correctional facilities in Nigeria.',
    heading: 'Every young life deserves another chance.',
    priority: '1.0',
    changefreq: 'monthly',
  },
  {
    path: '/about',
    name: 'about',
    title: 'About Us | Medmatics Prisons Initiative',
    description:
      'Our mission, vision and values — and why we believe every child and young person in custody in Nigeria deserves hope, dignity and another chance.',
    heading: 'About Medmatics Prisons Initiative',
    priority: '0.8',
    changefreq: 'yearly',
  },
  {
    path: '/our-work',
    name: 'work',
    title: 'Our Work: Outreach, Education & Advocacy | Medmatics',
    description:
      'Outreach visits, educational support, advocacy and community engagement for children and young people in correctional facilities across Nigeria.',
    heading: 'Our work',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/gallery',
    name: 'gallery',
    title: 'Gallery | Medmatics Prisons Initiative',
    description:
      'Photos from our outreach visits, mentoring sessions, celebrations and supply handovers at correctional facilities in Nigeria.',
    heading: 'Gallery',
    priority: '0.6',
    changefreq: 'monthly',
  },
  {
    path: '/get-involved',
    name: 'involved',
    title: 'Donate, Volunteer or Partner | Medmatics Prisons Initiative',
    description:
      'Donate by bank transfer, volunteer or partner with Medmatics Prisons Initiative to support children and young people in correctional facilities in Nigeria.',
    heading: 'Get involved',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/volunteer',
    name: 'volunteer',
    title: 'Volunteer With Us | Medmatics Prisons Initiative',
    description:
      'Apply to volunteer with Medmatics Prisons Initiative — mentor, teach and support children and young people in correctional facilities in Nigeria.',
    heading: 'Volunteer application',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/contact',
    name: 'contact',
    title: 'Contact Us | Medmatics Prisons Initiative',
    description:
      'Contact Medmatics Prisons Initiative by phone or WhatsApp on +44 7858 317108 — enquiries, volunteering, donations and partnerships welcome.',
    heading: 'Contact us',
    priority: '0.7',
    changefreq: 'yearly',
  },
]

export const notFound = {
  path: '/404',
  name: 'notfound',
  title: 'Page not found | Medmatics Prisons Initiative',
  description: 'The page you were looking for could not be found.',
  heading: 'Page not found',
  noindex: true,
}

export const pageByName = (name) => pages.find((p) => p.name === name) || notFound

/** Absolute URL when siteUrl is set, otherwise null. */
export const absUrl = (path) => (site.siteUrl ? site.siteUrl.replace(/\/$/, '') + path : null)

/** JSON-LD for the organisation and website (+ breadcrumbs for inner pages). */
export function structuredData(page) {
  const url = absUrl(page.path)
  const logo = site.siteUrl ? absUrl('/logo.png') : undefined
  const org = {
    '@type': 'NGO',
    '@id': site.siteUrl ? `${absUrl('/')}#organization` : undefined,
    name: site.name,
    alternateName: site.shortName,
    description: site.description,
    slogan: site.tagline,
    url: absUrl('/') || undefined,
    logo,
    telephone: site.phoneE164,
    areaServed: { '@type': 'Country', name: site.areaServed },
    knowsAbout: ['Juvenile justice', 'Youth rehabilitation', 'Prison outreach', 'Education support', 'Advocacy'],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: site.phoneE164,
      contactType: 'general enquiries',
      availableLanguage: ['English'],
    },
    sameAs: site.sameAs.length ? site.sameAs : undefined,
  }
  const graph = [org]
  if (site.siteUrl) {
    graph.push({
      '@type': 'WebSite',
      '@id': `${absUrl('/')}#website`,
      url: absUrl('/'),
      name: site.name,
      inLanguage: 'en-GB',
      publisher: { '@id': `${absUrl('/')}#organization` },
    })
    graph.push({
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: page.title,
      description: page.description,
      isPartOf: { '@id': `${absUrl('/')}#website` },
      about: { '@id': `${absUrl('/')}#organization` },
      inLanguage: 'en-GB',
    })
    if (page.path !== '/') {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: absUrl('/') },
          { '@type': 'ListItem', position: 2, name: page.heading, item: url },
        ],
      })
    }
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, (k, v) => (v === undefined ? undefined : v))
}
