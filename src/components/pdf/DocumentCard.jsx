import Icon from '../ui/Icon.jsx'
import { loadPdfjs } from '../../lib/pdf.js'

const warm = () => loadPdfjs().catch(() => {})

// A PDF document tile: the cover opens the in-page viewer, with explicit Read and Download actions underneath.
export default function DocumentCard({ doc, cover, meta, onOpen }) {
  return (
    <div className="group">
      <button
        type="button"
        onClick={() => onOpen(doc)}
        onPointerEnter={warm}
        onFocus={warm}
        aria-label={`Read ${doc.title} (PDF)`}
        className="relative block w-full text-left"
      >
        <div className="transition-transform duration-500 ease-out-soft group-hover:-translate-y-1.5">{cover}</div>
        <span className="pointer-events-none absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-bold tracking-wide text-ink shadow-lg transition-transform duration-500 ease-out-soft group-hover:-translate-y-1.5">
          <Icon name="file" size={14} className="text-brand" />
          PDF
        </span>
      </button>
      <h3 className="mt-5 text-xl font-semibold">{doc.title}</h3>
      <p className="mt-1 text-sm text-muted">
        {meta && `${meta} · `}PDF · {doc.size}
      </p>
      <div className="mt-4 flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() => onOpen(doc)}
          onPointerEnter={warm}
          className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-4 text-sm font-semibold text-white transition-colors hover:bg-brand"
        >
          <Icon name="file" size={16} />
          Read online
        </button>
        <a
          href={doc.src}
          download={doc.file}
          className="inline-flex h-10 items-center gap-2 rounded-full border border-ink/15 px-4 text-sm font-semibold transition-colors hover:border-ink hover:bg-ink hover:text-white"
        >
          <Icon name="download" size={16} />
          Download
        </a>
      </div>
    </div>
  )
}
