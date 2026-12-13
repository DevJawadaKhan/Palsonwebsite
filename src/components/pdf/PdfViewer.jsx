import { useEffect, useRef, useState } from 'react'
import Icon from '../ui/Icon.jsx'
import { loadPdfjs, pdfOptions } from '../../lib/pdf.js'

const ZOOMS = [1, 1.5, 2, 3]
const GAP = 16

// Renders one page only while it is near the viewport, and frees the canvas when it scrolls far away.
function PdfPage({ pdf, number, width, ratio, root }) {
  const wrap = useRef(null)
  const canvas = useRef(null)
  const [near, setNear] = useState(number <= 2)
  const [aspect, setAspect] = useState(ratio)
  const [rendered, setRendered] = useState(false)

  useEffect(() => {
    if (!root) return
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { root, rootMargin: '150% 0px' })
    io.observe(wrap.current)
    return () => io.disconnect()
  }, [root])

  useEffect(() => {
    const c = canvas.current
    if (!near || !width) {
      c.width = 0
      setRendered(false)
      return
    }
    let task
    let cancelled = false
    pdf
      .getPage(number)
      .then((page) => {
        if (cancelled) return
        const base = page.getViewport({ scale: 1 })
        setAspect(base.height / base.width)
        const dpr = Math.min(window.devicePixelRatio || 1, 2)
        const viewport = page.getViewport({ scale: (width / base.width) * dpr })
        c.width = Math.floor(viewport.width)
        c.height = Math.floor(viewport.height)
        task = page.render({ canvasContext: c.getContext('2d'), viewport })
        return task.promise
      })
      .then(() => !cancelled && setRendered(true))
      .catch(() => {})
    return () => {
      cancelled = true
      task?.cancel()
    }
  }, [near, width, pdf, number])

  return (
    <div
      ref={wrap}
      data-page={number}
      style={{ width, height: width * aspect }}
      className="relative mx-auto shrink-0 overflow-hidden rounded-sm bg-white shadow-[0_10px_40px_-12px_rgba(0,0,0,0.6)]"
    >
      {!rendered && (
        <span className="absolute inset-0 grid place-items-center text-sm font-medium text-ink/35">Page {number}</span>
      )}
      <canvas ref={canvas} aria-label={`Page ${number}`} className="relative block size-full" />
    </div>
  )
}

export default function PdfViewer({ doc, onClose }) {
  const scroller = useRef(null)
  const [root, setRoot] = useState(null)
  const [status, setStatus] = useState('loading')
  const [pdf, setPdf] = useState(null)
  const [ratio, setRatio] = useState(1.414)
  const [boxWidth, setBoxWidth] = useState(0)
  const [zoom, setZoom] = useState(0)
  const [current, setCurrent] = useState(1)
  const closeRef = useRef(onClose)
  closeRef.current = onClose

  // Back button / Escape close the viewer; the page behind does not scroll.
  useEffect(() => {
    window.history.pushState({ pdfViewer: true }, '')
    const onPop = () => closeRef.current()
    const onKey = (e) => e.key === 'Escape' && window.history.back()
    window.addEventListener('popstate', onPop)
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('popstate', onPop)
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [])

  useEffect(() => {
    let task
    let cancelled = false
    loadPdfjs()
      .then((lib) => {
        task = lib.getDocument({ url: doc.src, ...pdfOptions })
        return task.promise
      })
      .then(async (loaded) => {
        const first = await loaded.getPage(1)
        if (cancelled) return
        const vp = first.getViewport({ scale: 1 })
        setRatio(vp.height / vp.width)
        setPdf(loaded)
        setStatus('ready')
      })
      .catch(() => !cancelled && setStatus('error'))
    return () => {
      cancelled = true
      task?.destroy()
    }
  }, [doc.src])

  useEffect(() => {
    const el = scroller.current
    setRoot(el)
    const ro = new ResizeObserver(([e]) => setBoxWidth(e.contentRect.width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const fitWidth = Math.max(0, Math.min(boxWidth - 24, 1100))
  const pageWidth = Math.round(fitWidth * ZOOMS[zoom])

  const onScroll = () => {
    const el = scroller.current
    const mark = el.scrollTop + el.clientHeight / 3
    let page = 1
    for (const node of el.querySelectorAll('[data-page]')) {
      if (node.offsetTop > mark) break
      page = Number(node.dataset.page)
    }
    setCurrent(page)
  }

  const goTo = (n) => {
    const target = scroller.current.querySelector(`[data-page="${n}"]`)
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const total = pdf?.numPages ?? 0
  const downloadHref = status === 'error' ? doc.fallback : doc.src
  const iconBtn =
    'grid size-10 shrink-0 place-items-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent'

  return (
    <div role="dialog" aria-modal="true" aria-label={`${doc.title} (PDF)`} className="fixed inset-0 z-[60] flex flex-col bg-night text-white">
      <div className="flex h-16 shrink-0 items-center gap-2 border-b border-white/10 px-2 sm:gap-3 sm:px-4">
        <button type="button" onClick={() => window.history.back()} className={iconBtn} aria-label="Close PDF">
          <Icon name="close" size={22} />
        </button>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[15px] font-semibold">{doc.title}</p>
          <p className="flex items-center gap-1.5 text-xs text-white/55">
            <Icon name="file" size={13} />
            PDF{doc.size && ` · ${doc.size}`}
            {total > 0 && ` · ${total} pages`}
          </p>
        </div>
        <div className="flex items-center">
          <button type="button" onClick={() => setZoom((z) => z - 1)} disabled={zoom === 0 || status !== 'ready'} className={iconBtn} aria-label="Zoom out">
            <Icon name="minus" size={20} />
          </button>
          <span className="hidden w-12 text-center text-sm text-white/70 tabular-nums sm:block">{ZOOMS[zoom] * 100}%</span>
          <button
            type="button"
            onClick={() => setZoom((z) => z + 1)}
            disabled={zoom === ZOOMS.length - 1 || status !== 'ready'}
            className={iconBtn}
            aria-label="Zoom in"
          >
            <Icon name="plus" size={20} />
          </button>
        </div>
        <a
          href={downloadHref}
          download={doc.file}
          className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-brand px-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark sm:px-4"
          aria-label={`Download ${doc.title} PDF`}
        >
          <Icon name="download" size={18} />
          <span className="hidden sm:inline">Download</span>
        </a>
      </div>

      <div ref={scroller} onScroll={onScroll} className="relative flex-1 overflow-auto overscroll-contain">
        {status === 'ready' && pageWidth > 0 && (
          <div className="flex w-max min-w-full flex-col items-center px-3 pt-4 pb-28" style={{ gap: GAP }}>
            {Array.from({ length: total }, (_, i) => (
              <PdfPage key={i + 1} pdf={pdf} number={i + 1} width={pageWidth} ratio={ratio} root={root} />
            ))}
          </div>
        )}

        {status === 'loading' && (
          <div className="absolute inset-0 grid place-items-center p-6 text-center">
            <div>
              <span className="mx-auto block size-10 animate-spin rounded-full border-[3px] border-white/15 border-t-brand" />
              <p className="mt-5 font-semibold">Opening {doc.title}…</p>
              <p className="mt-1 text-sm text-white/55">The first pages appear before the whole file has loaded.</p>
            </div>
          </div>
        )}

        {status === 'error' && (
          <div className="absolute inset-0 grid place-items-center p-6 text-center">
            <div className="max-w-sm">
              <p className="text-lg font-semibold">This PDF can’t be shown here right now.</p>
              <p className="mt-2 text-sm text-white/60">You can still open it in your browser or download it.</p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <a href={doc.fallback} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-ink">
                  Open PDF <Icon name="arrowUpRight" size={16} />
                </a>
                <a href={doc.fallback} download={doc.file} className="inline-flex h-11 items-center gap-2 rounded-full border border-white/30 px-5 text-sm font-semibold">
                  <Icon name="download" size={16} /> Download
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      {status === 'ready' && total > 1 && (
        <div className="pointer-events-none absolute inset-x-0 bottom-5 flex justify-center">
          <div className="pointer-events-auto flex items-center gap-1 rounded-full bg-black/80 p-1 shadow-xl ring-1 ring-white/10 backdrop-blur">
            <button type="button" onClick={() => goTo(current - 1)} disabled={current <= 1} className={iconBtn} aria-label="Previous page">
              <Icon name="chevronLeft" size={20} />
            </button>
            <span className="min-w-20 text-center text-sm font-medium tabular-nums" aria-live="polite">
              {current} / {total}
            </span>
            <button type="button" onClick={() => goTo(current + 1)} disabled={current >= total} className={iconBtn} aria-label="Next page">
              <Icon name="chevronRight" size={20} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
