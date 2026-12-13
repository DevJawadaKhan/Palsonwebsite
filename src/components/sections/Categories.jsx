import { Link } from 'react-router-dom'
import { categories } from '../../data/site.js'
import Icon from '../ui/Icon.jsx'
import Reveal from '../ui/Reveal.jsx'

export default function Categories({ linkTo = '/catalogue' }) {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {categories.map((c, i) => (
        <Reveal key={c.title} delay={i * 100}>
          <Link
            to={linkTo}
            className="group relative flex h-full flex-col overflow-hidden rounded-[24px] bg-white ring-1 ring-black/5 transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(22,22,24,0.3)]"
          >
            <div className="aspect-[4/3.4] overflow-hidden bg-white">
              <img
                src={c.image}
                alt={c.alt}
                title={`${c.alt} | Palson`}
                loading="lazy"
                decoding="async"
                className="size-full object-contain p-6 transition-transform duration-700 ease-out-soft group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 items-end justify-between gap-4 border-t border-line p-6">
              <div>
                <h3 className="text-2xl font-semibold">{c.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{c.text}</p>
              </div>
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-cream transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                <Icon name="arrowUpRight" size={18} />
              </span>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  )
}
