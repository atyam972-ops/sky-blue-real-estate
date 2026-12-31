# Crestmoor Estates — كريستمور للعقارات

Demo site for the fictional company Crestmoor Estates, with a head office in Vancouver, Canada, and a listings desk covering Alexandria.
Built with Vite, React 19, Tailwind CSS v4 and TypeScript.

- **Arabic / English**: Arabic is the default UI (RTL, Arabic font). The switch is in the header; the choice is saved on the device (`localStorage`, key `skyblue:lang:v1`). English strings are the i18n keys; the Arabic dictionary is in `src/i18n-ar.ts`.
- **Pages**: Home, Search (`/search`), Property (`/property/:id`), Developments, Agents, Valuation, Insights, Saved, About, Office (`/office`), Styleguide, 404. All routes are client-side (SPA).
- **Forms**: every form (viewing, question, valuation, agent message, contact) opens WhatsApp with a ready message. No backend is needed.
- **Content**: listings, developments, agents, offices and images live in `src/content.ts`. All prices are in EGP (ج.م).
- **Images**: place photos of Alexandria areas (`public/images/area-*.webp`, Wikimedia Commons, credits in `PHOTO_CREDITS`), illustrative office photos (`public/images/office-*.webp`) and interiors.
- **Design**: brand colours ink `#141414`, orange `#e04a33`, deep orange `#b52b18`; shared UI in `src/components`.

## Run it

```sh
bun install
bun run dev        # http://localhost:5321
bun run typecheck
bun run build      # dist/client (static site) + dist/luxury_real_estate (Cloudflare Worker)
```

## Deploy

- **Vercel**: the repo is connected to Vercel. `vercel.json` builds with `vite build`, serves `dist/client`, and rewrites all routes to `index.html`.
- **Cloudflare Workers / Freebuff Sites**: `deploy.json` + `wrangler.jsonc` deploy the Worker in `src/worker/index.ts`, which serves the static files and has optional JSON API routes (`/api/enquiries`, `/api/valuations`, `/api/alerts`, `/api/subscribe`). The current UI does not call them.

## Credits

Designed & developed by Mahmoud Atya Kasem.
Alexandria photos from Wikimedia Commons, CC BY / CC BY-SA (authors listed in `PHOTO_CREDITS` in `src/content.ts`).
