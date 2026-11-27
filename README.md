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
- Contact number, photos, programmes, facilities, gallery captions: `src/data.js`
- Colours & fonts: top of `src/styles/main.css`
- Pages: `src/views/*.vue`
- The contact / volunteer form opens WhatsApp with the message pre-filled (`src/components/WhatsAppForm.vue`).
