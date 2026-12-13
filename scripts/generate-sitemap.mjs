// Writes public/sitemap.xml (pages, images with title/caption, and PDFs). Runs before every build.
import { writeFileSync } from 'node:fs'
import { siteUrl, seo, imageSeo, gallery, heroSlides, categories, featuredProducts, catalogues, profiles } from '../src/data/site.js'

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const abs = (p) => (p.startsWith('http') ? p : siteUrl + p)

const pageImages = {
  '/': [
    ...heroSlides.map((s) => ({ src: s.src, alt: s.alt })),
    ...categories.map((c) => ({ src: c.image, alt: c.alt })),
    ...featuredProducts.map((p) => ({ src: p.image, alt: `Palson ${p.name}` })),
    { src: '/images/collection.webp', alt: 'Palson appliance collection: coffee maker, blender, kettle, toaster and hand blender' },
    { src: '/images/distributor-handshake.webp', alt: 'Two business partners shaking hands in a warehouse: become a Palson distributor' },
  ],
  '/media': gallery.map((g) => ({ src: g.src, alt: g.alt })),
}

const imageXml = (list) => {
  const seen = new Set()
  return list
    .filter((i) => i.src && !seen.has(i.src) && seen.add(i.src))
    .map((i) => {
      const s = imageSeo(i)
      return `    <image:image>
      <image:loc>${esc(abs(i.src))}</image:loc>
      <image:title>${esc(s.title)}</image:title>
      <image:caption>${esc(s.description)}</image:caption>
    </image:image>`
    })
    .join('\n')
}

const today = new Date().toISOString().slice(0, 10)
const urls = [
  ...Object.values(seo).map((p) => ({ loc: p.path, images: pageImages[p.path] ?? [], priority: p.path === '/' ? '1.0' : '0.8' })),
]

const pageXml = urls
  .map(
    (u) => `  <url>
    <loc>${siteUrl}${u.loc === '/' ? '/' : u.loc}</loc>
    <lastmod>${today}</lastmod>
    <priority>${u.priority}</priority>
${imageXml(u.images)}
  </url>`,
  )
  .join('\n')

const pdfs = [...catalogues, ...profiles].filter((d) => d.file.startsWith('/'))
const pdfXml = pdfs.map((d) => `  <url>\n    <loc>${esc(siteUrl + d.file)}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>0.5</priority>\n  </url>`).join('\n')

writeFileSync(
  new URL('../public/sitemap.xml', import.meta.url),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${pageXml}
${pdfXml}
</urlset>
`,
)
console.log(`sitemap.xml: ${urls.length} pages, ${urls.reduce((n, u) => n + new Set(u.images.map((i) => i.src)).size, 0)} images, ${pdfs.length} PDFs`)
