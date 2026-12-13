import { useRef } from 'react'
import { featuredProducts } from '../../data/site.js'
import SectionHeader from '../ui/SectionHeader.jsx'
import Icon from '../ui/Icon.jsx'

export default function FeaturedProducts() {
  const rail = useRef(null)
  const scroll = (dir) => rail.current?.scrollBy({ left: dir * rail.current.clientWidth * 0.8, behavior: 'smooth' })

  return (
    <section className="overflow-hidden py-24 sm:py-32">
      <div className="container-x">
        <SectionHeader
          eyebrow="From the range"
          title="Made for the way you live."
          intro="A few favourites from more than 230 Palson products."
          action={
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => scroll(-1)}
                aria-label="Scroll products left"
                className="grid size-12 place-items-center rounded-full border border-ink/15 transition-colors hover:bg-ink hover:text-white"
              >
                <Icon name="arrowLeft" size={18} />
              </button>
              <button
                type="button"
                onClick={() => scroll(1)}
                aria-label="Scroll products right"
                className="grid size-12 place-items-center rounded-full border border-ink/15 transition-colors hover:bg-ink hover:text-white"
              >
                <Icon name="arrowRight" size={18} />
              </button>
            </div>
          }
        />
      </div>

      <ul
        ref={rail}
        className="container-x mt-14 flex snap-x snap-mandatory scroll-px-4 gap-5 sm:scroll-px-6 lg:scroll-px-10 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {featuredProducts.map((p) => (
          <li key={p.name} className="w-[78%] shrink-0 snap-start sm:w-[44%] lg:w-[calc((100%-3*1.25rem)/4)]">
            <figure className="group h-full overflow-hidden rounded-[24px] bg-white ring-1 ring-black/5">
              <div className="aspect-square overflow-hidden">
                <img
                  src={p.image}
                  alt={`Palson ${p.name}`}
                  title={`Palson ${p.name} | ${p.category} appliances`}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-contain p-8 transition-transform duration-700 ease-out-soft group-hover:scale-105"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-3 border-t border-line px-6 py-5">
                <span className="font-display text-lg font-semibold">{p.name}</span>
                <span className="shrink-0 rounded-full bg-cream px-3 py-1 text-xs font-medium text-muted">{p.category}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}
