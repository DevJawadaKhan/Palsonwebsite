import { useCallback, useEffect, useRef, useState } from 'react'
import { heroSlides } from '../../data/site.js'
import Button from '../ui/Button.jsx'
import Icon from '../ui/Icon.jsx'
import Reveal from '../ui/Reveal.jsx'

const INTERVAL = 6000

export default function Hero() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchX = useRef(null)
  const count = heroSlides.length

  const go = useCallback((i) => setIndex(((i % count) + count) % count), [count])

  useEffect(() => {
    if (paused) return
    const id = setTimeout(() => go(index + 1), INTERVAL)
    return () => clearTimeout(id)
  }, [index, paused, go])

  const onTouchStart = (e) => (touchX.current = e.touches[0].clientX)
  const onTouchEnd = (e) => {
    if (touchX.current === null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1))
    touchX.current = null
  }

  return (
    <section className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute top-1/3 -left-40 size-[480px] rounded-full bg-brand/[0.06] blur-3xl" />

      <div className="container-x relative grid items-center gap-12 pt-10 pb-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:pt-16 lg:pb-24">
        <Reveal>
          <p className="eyebrow">Household appliances · Barcelona</p>
          <h1 className="mt-6 text-[clamp(2.75rem,6vw,5.25rem)] leading-[0.95] font-semibold">
            Guarantor of sustained <span className="text-brand">success</span> stories.
          </h1>
          <p className="mt-7 max-w-lg text-lg leading-relaxed text-muted">
            For more than 40 years, Palson has made kitchen, personal-care and home-care appliances that look considered
            and keep working — sold through partners across Europe and the Middle East.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button to="/catalogue">Explore the catalogue</Button>
            <Button to="/distributor" variant="outline" icon={null}>
              Become a distributor
            </Button>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Featured products"
            className="relative"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <div className="relative aspect-[1376/768] overflow-hidden rounded-[28px] bg-white shadow-[0_30px_80px_-30px_rgba(22,22,24,0.35)] ring-1 ring-black/5">
              {heroSlides.map((s, i) => (
                <img
                  key={s.src}
                  src={s.src}
                  alt={s.alt}
                  title={`${s.alt} | Palson`}
                  width="1376"
                  height="768"
                  fetchPriority={i === 0 ? 'high' : undefined}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  aria-hidden={i !== index}
                  className={`absolute inset-0 size-full object-cover transition-all duration-[1200ms] ease-out-soft ${
                    i === index ? 'scale-100 opacity-100' : 'scale-[1.04] opacity-0'
                  }`}
                />
              ))}
            </div>

            <div className="mt-5 flex items-center gap-5">
              <div className="flex flex-1 gap-2">
                {heroSlides.map((s, i) => (
                  <button
                    key={s.src}
                    type="button"
                    onClick={() => go(i)}
                    aria-label={`Show slide ${i + 1}: ${s.label}`}
                    aria-current={i === index}
                    className="group flex-1 py-4 text-left sm:py-2"
                  >
                    <span className="block h-[3px] overflow-hidden rounded-full bg-ink/10">
                      <span
                        key={i === index ? `active-${index}` : 'idle'}
                        className={`block h-full origin-left rounded-full bg-ink ${
                          i === index ? 'animate-progress' : i < index ? 'scale-x-100' : 'scale-x-0'
                        } ${paused ? '[animation-play-state:paused]' : ''}`}
                      />
                    </span>
                    <span
                      className={`mt-2.5 hidden text-xs font-medium transition-colors sm:block ${
                        i === index ? 'text-ink' : 'text-muted group-hover:text-ink'
                      }`}
                    >
                      {s.label}
                    </span>
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => go(index - 1)}
                  aria-label="Previous slide"
                  className="grid size-11 place-items-center rounded-full border border-ink/15 transition-colors hover:bg-ink hover:text-white"
                >
                  <Icon name="arrowLeft" size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => go(index + 1)}
                  aria-label="Next slide"
                  className="grid size-11 place-items-center rounded-full border border-ink/15 transition-colors hover:bg-ink hover:text-white"
                >
                  <Icon name="arrowRight" size={18} />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
