import { features } from '../../data/site.js'
import Icon from '../ui/Icon.jsx'
import Reveal from '../ui/Reveal.jsx'

export default function Features({ dark = false }) {
  return (
    <div className="grid gap-px overflow-hidden rounded-[24px] bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-4">
      {features.map((f, i) => (
        <Reveal
          key={f.title}
          delay={i * 80}
          className={`group flex flex-col p-8 transition-colors duration-500 ${dark ? 'bg-night hover:bg-[#19191c]' : 'bg-white hover:bg-cream'}`}
        >
          <div className="flex items-center justify-between">
            <span className="grid size-12 place-items-center rounded-2xl bg-brand/10 text-brand transition-colors duration-500 group-hover:bg-brand group-hover:text-white">
              <Icon name={f.icon} size={22} />
            </span>
            <span className={`font-display text-sm font-medium ${dark ? 'text-white/30' : 'text-ink/25'}`}>0{i + 1}</span>
          </div>
          <h3 className={`mt-10 text-xl font-semibold ${dark ? 'text-white' : ''}`}>{f.title}</h3>
          <p className={`mt-3 text-[15px] leading-relaxed ${dark ? 'text-white/60' : 'text-muted'}`}>{f.text}</p>
        </Reveal>
      ))}
    </div>
  )
}
