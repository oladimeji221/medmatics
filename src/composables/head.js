// Keeps <head> in sync with the current route while people navigate inside the app.
// (The first page load already has the right tags baked in by scripts/seo-build.mjs.)
import { site, absUrl, structuredData } from '../seo'

function meta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (content == null) return el && el.remove()
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function link(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`)
  if (!href) return el && el.remove()
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export function applyHead(page) {
  const url = absUrl(page.path)
  document.title = page.title
  meta('name', 'description', page.description)
  meta('name', 'robots', page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large')
  meta('property', 'og:title', page.title)
  meta('property', 'og:description', page.description)
  meta('property', 'og:url', url)
  meta('name', 'twitter:title', page.title)
  meta('name', 'twitter:description', page.description)
  link('canonical', page.noindex ? null : url)

  let ld = document.getElementById('ld-json')
  if (!ld) {
    ld = document.createElement('script')
    ld.type = 'application/ld+json'
    ld.id = 'ld-json'
    document.head.appendChild(ld)
  }
  ld.textContent = structuredData(page)
}

export { site }
