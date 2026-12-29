# Sky Blue Real Estate — سكاي بلو للعقارات

Marketing site for Sky Blue Real Estate Company, Alexandria (سيدي جابر).
Built with Vite, React 19, Tailwind CSS v4 and TypeScript.

- **Arabic / English**: Arabic is the default UI (RTL, Arabic font). The switch is in the header; the choice is saved on the device (`localStorage`, key `skyblue:lang:v1`). English strings are the i18n keys; the Arabic dictionary is in `src/i18n-ar.ts`.
- **Pages**: Home, Search (`/search`), Property (`/property/:id`), Developments, Agents, Valuation, Insights, Saved, About, Office (`/office`), Styleguide, 404. All routes are client-side (SPA).
- **Forms**: every form (viewing, question, valuation, agent message, contact) opens WhatsApp with a ready message. No backend is needed.
- **Content**: listings, developments, agents, offices and images live in `src/content.ts`. All prices are in EGP (ج.م).
- **Images**: real photos of Alexandria areas (`public/images/area-*.webp`), office photos and interiors. Credits are in `PHOTO_CREDITS` and shown in the footer.
- **Design**: brand colours navy `#10202f`, sky `#7fbbdf`, deep `#1f5f8b`; shared UI in `src/components`.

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
