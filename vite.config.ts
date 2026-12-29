import { cloudflare } from '@cloudflare/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// On Vercel the site is a plain static SPA (dist/client), so the Cloudflare
// Workers plugin is skipped there. Elsewhere it builds the Worker too.
const onVercel = Boolean(process.env.VERCEL)

export default defineConfig({
  plugins: [react(), tailwindcss(), ...(onVercel ? [] : [cloudflare()])],
  build: onVercel ? { outDir: 'dist/client', emptyOutDir: true } : undefined,
  server: { port: 5321, strictPort: false },
})
