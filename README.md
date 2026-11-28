# Medmatics Prisons Initiative — website

Vue 3 + Vite + Vue Router. No UI libraries; all animation is hand-written CSS/JS.

## Commands
- `npm install` — first time only
- `npm run dev` — local development at http://localhost:5173
- `npm run build` — production build for a domain root (e.g. https://medmatics.org) → `dist/`
- `npm run build:xampp` — build that runs at http://localhost/medmatics/dist/

Upload the contents of `dist/` to the web host. `dist/.htaccess` makes clean URLs (/about, /gallery…) work on Apache.
On Nginx/Netlify/Vercel, add an SPA fallback to `index.html` instead.

## Where to edit
- Contact number, bank details, photos, programmes, facilities, gallery captions: `src/data.js`
- Colours & fonts: top of `src/styles/main.css`
- Pages: `src/views/*.vue`
- Contact form (`src/components/WhatsAppForm.vue`) and the 3-step volunteer application at `/volunteer`
  (`src/components/VolunteerForm.vue`) open WhatsApp with the message pre-filled. To send applications to an
  email inbox or database instead, replace the `deliver()` function in `VolunteerForm.vue`.

## SEO & sharing
- Domain: `siteUrl` in `site.config.js` is set to `https://medmaticsprisoninitiative.com`. If the domain changes, update it and rebuild.
- Page titles and descriptions: `src/seo.js`.
- `npm run build` runs `scripts/seo-build.mjs` after Vite, which writes one HTML file per page
  (`index.html`, `about.html`, …) with its own title, description, Open Graph/Twitter tags and
  JSON-LD (NGO + WebSite + breadcrumbs), plus `404.html`, `robots.txt` and `sitemap.xml`.
- Share image: `public/og-image.jpg` (1200×630). Icons + `site.webmanifest` are in `public/`.
- After launch: add the site to Google Search Console and submit `/sitemap.xml`; test link previews with
  the Facebook Sharing Debugger and LinkedIn Post Inspector.
