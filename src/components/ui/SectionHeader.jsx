import Reveal from './Reveal.jsx'

export default function SectionHeader({ eyebrow, title, intro, action, align = 'left', dark = false, className = '' }) {
  const centered = align === 'center'
  return (
    <Reveal
      className={`flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${centered ? 'items-center text-center md:flex-col md:items-center' : ''} ${className}`}
    >
      <div className={centered ? 'max-w-2xl' : 'max-w-3xl'}>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className={`mt-4 text-4xl leading-[1.05] font-semibold sm:text-5xl ${dark ? 'text-white' : 'text-ink'}`}>{title}</h2>
        {intro && <p className={`mt-5 text-lg leading-relaxed ${dark ? 'text-white/65' : 'text-muted'}`}>{intro}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </Reveal>
  )
}
