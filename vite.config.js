import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// The PDF host sends no CORS headers, so the in-page viewer reads PDFs through /docs on our own origin.
// vercel.json and public/_redirects do the same in production.
const docsProxy = {
  '/docs': {
    target: 'https://palsonworld.org',
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/docs/, '/wp-content/uploads/2026/06'),
  },
}

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { proxy: docsProxy },
  preview: { proxy: docsProxy },
})
