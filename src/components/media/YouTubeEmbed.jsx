import { useState } from 'react'
import Icon from '../ui/Icon.jsx'

// Shows a thumbnail until clicked, so YouTube's player only loads when someone wants to watch.
export default function YouTubeEmbed({ id, title, className = '' }) {
  const [playing, setPlaying] = useState(false)
  const [thumb, setThumb] = useState(`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`)

  return (
    <div className={`relative aspect-video overflow-hidden rounded-[24px] bg-night ${className}`}>
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 size-full" aria-label={`Play video: ${title}`}>
          <img
            src={thumb}
            alt={`${title} (video thumbnail)`}
            title={title}
            loading="lazy"
            decoding="async"
            onLoad={(e) => {
              // YouTube serves a 120px grey placeholder when there is no max-res thumbnail.
              if (e.currentTarget.naturalWidth <= 120) setThumb(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`)
            }}
            className="size-full object-cover opacity-90 transition duration-700 ease-out-soft group-hover:scale-[1.03] group-hover:opacity-100"
          />
          <span className="absolute inset-0 bg-linear-to-t from-black/60 via-black/10 to-transparent" />
          <span className="absolute top-1/2 left-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-brand shadow-xl transition-transform duration-500 group-hover:scale-110">
            <Icon name="play" size={28} className="translate-x-0.5" />
          </span>
        </button>
      )}
    </div>
  )
}
