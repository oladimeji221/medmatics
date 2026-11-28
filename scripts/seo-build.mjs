// Runs after `vite build`.
// 1. Writes one HTML file per page (index.html, about.html, …) with that page's title,
//    description, Open Graph / Twitter tags, canonical URL and JSON-LD baked in, plus a
//    <noscript> summary. Link-preview bots (WhatsApp, Facebook, LinkedIn, X) don't run
//    JavaScript, so this is what makes shared links look right.
// 2. Writes robots.txt and (once siteUrl is set) sitemap.xml.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { pages, notFound, site, absUrl, structuredData } from '../src/seo.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')
const base = (process.env.VITE_BASE || '/').replace(/\/?$/, '/')
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const today = new Date().toISOString().slice(0, 10)

// Keep a copy of the untouched Vite template so the script can safely be re-run.
const cacheDir = resolve(root, 'node_modules/.cache')
const cached = resolve(cacheDir, 'seo-template.html')
let template = readFileSync(resolve(dist, 'index.html'), 'utf8')
const hasMarkers = (s) => s.includes('<!-- seo:start') && s.includes('<!-- seo:noscript -->')
if (hasMarkers(template)) {
  mkdirSync(cacheDir, { recursive: true })
  writeFileSync(cached, template)
} else if (existsSync(cached)) {
  template = readFileSync(cached, 'utf8')
} else {
  throw new Error('seo-build: markers not found in dist/index.html — run `vite build` first')
}

const imageUrl = absUrl(site.ogImage) || `${base}${site.ogImage.replace(/^\//, '')}`
const pageHref = (p) => (p.path === '/' ? base : `${base}${p.path.slice(1)}`)

function head(page) {
  const url = absUrl(page.path)
  const t = [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    `<meta name="robots" content="${page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}" />`,
    url && !page.noindex ? `<link rel="canonical" href="${esc(url)}" />` : '',
    `<meta property="og:site_name" content="${esc(site.name)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="${site.locale}" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    url ? `<meta property="og:url" content="${esc(url)}" />` : '',
    `<meta property="og:image" content="${esc(imageUrl)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:type" content="image/jpeg" />`,
    `<meta property="og:image:alt" content="${esc(site.ogImageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(page.title)}" />`,
    `<meta name="twitter:description" content="${esc(page.description)}" />`,
    `<meta name="twitter:image" content="${esc(imageUrl)}" />`,
    `<meta name="twitter:image:alt" content="${esc(site.ogImageAlt)}" />`,
    `<script type="application/ld+json" id="ld-json">${structuredData(page).replace(/</g, '\\u003c')}</script>`,
  ]
  return t.filter(Boolean).join('\n    ')
}

function noscript(page) {
  const links = pages.map((p) => `<li><a href="${pageHref(p)}">${esc(p.heading)}</a></li>`).join('')
  return `<noscript>
      <main style="font-family:system-ui,sans-serif;max-width:720px;margin:40px auto;padding:0 20px;line-height:1.6">
        <h1>${esc(page.heading)}</h1>
        <p>${esc(page.description)}</p>
        <p>${esc(site.name)} — ${esc(site.tagline)} Call or WhatsApp <a href="tel:${site.phoneE164}">${esc(site.phone)}</a>.</p>
        <nav aria-label="Site"><ul>${links}</ul></nav>
      </main>
    </noscript>`
}

const render = (page) =>
  template
    .replace(/<!-- seo:start[\s\S]*?<!-- seo:end -->/, head(page))
    .replace('<!-- seo:noscript -->', noscript(page))

for (const page of pages) {
  const file = page.path === '/' ? 'index.html' : `${page.path.slice(1)}.html`
  writeFileSync(resolve(dist, file), render(page))
}
writeFileSync(resolve(dist, '404.html'), render(notFound))

// robots.txt
const robots = ['User-agent: *', 'Allow: /', '']
if (site.siteUrl) robots.push(`Sitemap: ${absUrl('/sitemap.xml')}`, '')
writeFileSync(resolve(dist, 'robots.txt'), robots.join('\n'))

// sitemap.xml
if (site.siteUrl) {
  const urls = pages
    .map((p) => `  <url>\n    <loc>${absUrl(p.path)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${p.changefreq}</changefreq>\n    <priority>${p.priority}</priority>\n  </url>`)
    .join('\n')
  writeFileSync(resolve(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
  console.log(`seo-build: ${pages.length} pages + 404, robots.txt, sitemap.xml for ${site.siteUrl}`)
} else {
  console.warn(
    '\n\x1b[33mseo-build: siteUrl is empty in site.config.js — canonical URLs, og:url and sitemap.xml were skipped.\n' +
      'Set it to the live domain (e.g. https://www.yourdomain.org) and rebuild before launch.\x1b[0m\n'
  )
  console.log(`seo-build: ${pages.length} pages + 404 and robots.txt written`)
}
