# Deploying to Netlify

The Magic Patterns export (`index.html`, `vite.config.ts`, `pages/`, `src/*.frame`,
`src/*.prototype`) is a **design preview**: its home page is a list of links, and
the real site uses an in-memory router, so pages have no URLs of their own.

The production site lives in `app/` and reuses exactly the same pages and
components with a real router. Magic Patterns syncs can keep overwriting the
export files without breaking the deploy.

| File | Purpose |
| --- | --- |
| `netlify.toml` | Build command, publish dir, Node 22, SPA redirect, cache + security headers |
| `vite.netlify.config.ts` | Production Vite build (root `app/` → `dist/`) |
| `app/index.html`, `app/main.tsx`, `app/app.css` | Production entry with `BrowserRouter` |
| `app/public/` | `robots.txt`, `sitemap.xml`, `favicon.svg` |
| `netlify/functions/contact.mts` | `POST /api/contact`: emails booking requests via Resend |

## Netlify settings

Netlify reads `netlify.toml`, so you don't need to fill in the build fields by hand:
build command `npm run build:netlify`, publish directory `dist`, functions `netlify/functions`.
If the site's UI has other values set, clear them so the toml wins.

### Environment variables (Site configuration → Environment variables)

| Name | Example |
| --- | --- |
| `RESEND_API_KEY` | `re_…` from resend.com |
| `BOOKING_EMAIL_TO` | `hola@barnacamperpark.es` (comma-separate for several) |
| `BOOKING_EMAIL_FROM` | `Barna Camper Park <reservas@barnacamperpark.es>` (domain verified in Resend) |

Without them, `/api/contact` answers 503 and the form shows its error state with the
phone/WhatsApp fallback, so no request is silently lost.

## Local

```bash
npm install
npm run build:netlify && npm run preview:netlify   # site at http://localhost:4173
npx netlify dev                                     # site + /api/contact function
```
