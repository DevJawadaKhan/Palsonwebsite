import { DOCS_BASE } from '../data/site.js'

const PDFJS = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.4.168/'
let loading

// pdf.js comes from a CDN on first use, so it adds nothing to the site bundle.
export function loadPdfjs() {
  loading ??= import(/* @vite-ignore */ `${PDFJS}build/pdf.min.mjs`)
    .then((lib) => {
      lib.GlobalWorkerOptions.workerSrc = `${PDFJS}build/pdf.worker.min.mjs`
      return lib
    })
    .catch((err) => {
      loading = undefined
      throw err
    })
  return loading
}

export const pdfOptions = {
  cMapUrl: `${PDFJS}cmaps/`,
  cMapPacked: true,
  standardFontDataUrl: `${PDFJS}standard_fonts/`,
  // Fetch only the byte ranges for pages being looked at, so big PDFs open quickly.
  disableAutoFetch: true,
  disableStream: true,
  rangeChunkSize: 512 * 1024,
}

// Warm pdf.js while the page is idle, so opening a document feels instant.
export function preloadPdfjs() {
  const run = () => loadPdfjs().catch(() => {})
  if ('requestIdleCallback' in window) requestIdleCallback(run, { timeout: 3000 })
  else setTimeout(run, 1500)
}

// `src` is same-origin (proxied) so pdf.js can read it and `download` works; `fallback` is the direct link.
// A file path starting with '/' is served from this site's own public folder.
export function pdfDoc(title, file, size) {
  if (file.startsWith('/')) return { title, size, file: file.split('/').pop(), src: file, fallback: file }
  return { title, size, file, src: `/docs/${file}`, fallback: DOCS_BASE + file }
}
