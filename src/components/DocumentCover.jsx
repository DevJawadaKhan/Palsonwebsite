import Logo from './ui/Logo.jsx'

const tones = {
  ink: 'bg-ink text-white',
  brand: 'bg-brand-dark text-white',
  sand: 'bg-sand text-ink',
}

// A typographic "book cover" for a PDF, so catalogues and profiles read as a set.
export default function DocumentCover({ year, label, tone = 'ink', image, className = '' }) {
  const light = tone !== 'sand'
  return (
    <div className={`relative isolate flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-[20px] p-6 sm:p-7 ${tones[tone]} ${className}`}>
      {image && (
        <img src={image} alt="" loading="lazy" className="absolute inset-0 -z-10 size-full object-cover opacity-55 transition-transform duration-700 ease-out-soft group-hover:scale-105" />
      )}
      {image && <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-black/85 via-black/30 to-black/20" />}
      <svg aria-hidden="true" viewBox="0 0 200 200" className={`absolute -right-16 -bottom-16 -z-10 size-64 ${light ? 'text-white/10' : 'text-ink/10'}`} fill="none" stroke="currentColor">
        <circle cx="100" cy="100" r="98" />
        <circle cx="100" cy="100" r="70" />
        <circle cx="100" cy="100" r="42" />
      </svg>

      <div className="flex items-start justify-between gap-4">
        <Logo light={light} className="h-5" />
        <span className={`text-[11px] font-semibold tracking-[0.18em] uppercase ${light ? 'text-white/60' : 'text-ink/50'}`}>{label}</span>
      </div>
      <div>
        <span className="block h-1 w-10 rounded-full bg-brand" />
        <p className="mt-4 font-display text-6xl leading-none font-semibold tracking-tight sm:text-7xl">{year}</p>
      </div>
    </div>
  )
}
