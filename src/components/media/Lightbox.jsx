import { useEffect, useRef } from 'react'
import Icon from '../ui/Icon.jsx'
import { imageSeo } from '../../data/site.js'

// Full-screen image viewer built on <dialog>, which handles focus trapping and Escape for us.
export default function Lightbox({ images, index, onClose, onChange }) {
  const dialog = useRef(null)
  const open = index !== null
  const image = open ? images[index] : null

  useEffect(() => {
    const d = dialog.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'ArrowRight') onChange((index + 1) % images.length)
      if (e.key === 'ArrowLeft') onChange((index - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, index, images.length, onChange])

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && onClose()}
      aria-label="Image viewer"
      className="m-0 size-full max-h-none max-w-none bg-transparent p-0 backdrop:bg-black/90 backdrop:backdrop-blur-sm"
    >
      {image && (
        <div className="flex size-full flex-col" onClick={(e) => e.target === e.currentTarget && onClose()}>
          <div className="flex items-center justify-between px-4 py-4 text-white sm:px-6">
            <p className="text-sm text-white/60 tabular-nums">
              {index + 1} / {images.length}
            </p>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="grid size-11 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
            >
              <Icon name="close" size={22} />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20" onClick={(e) => e.target === e.currentTarget && onClose()}>
            <img key={image.src} src={image.src} alt={image.alt} title={imageSeo(image).title} className="max-h-full max-w-full rounded-xl object-contain" />
            <button
              type="button"
              onClick={() => onChange((index - 1 + images.length) % images.length)}
              aria-label="Previous image"
              className="absolute left-2 grid size-12 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25 sm:left-6"
            >
              <Icon name="chevronLeft" size={24} />
            </button>
            <button
              type="button"
              onClick={() => onChange((index + 1) % images.length)}
              aria-label="Next image"
              className="absolute right-2 grid size-12 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25 sm:right-6"
            >
              <Icon name="chevronRight" size={24} />
            </button>
          </div>

          <p className="px-6 py-5 text-center text-sm text-white/75">{image.alt}</p>
        </div>
      )}
    </dialog>
  )
}
