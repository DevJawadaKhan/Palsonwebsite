import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'

export default function BrandStory() {
  return (
    <section className="bg-night text-white">
      <div className="container-x grid items-center gap-14 py-24 sm:py-32 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative">
          <div className="overflow-hidden rounded-[28px] bg-white">
            <img
              src="/images/collection.webp"
              alt="Palson appliance collection — coffee maker, blender, kettle, toaster and hand blender"
              width="1264"
              height="842"
              title="Palson appliance collection | Palson household appliances"
              loading="lazy"
              decoding="async"
              className="w-full"
            />
          </div>
          <div className="absolute -right-3 -bottom-6 rounded-2xl bg-brand px-6 py-5 shadow-2xl sm:-right-6">
            <p className="font-display text-4xl font-semibold">40+</p>
            <p className="text-sm text-white/80">years of expertise</p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-brand uppercase before:h-px before:w-6 before:bg-current">
            Our story
          </p>
          <h2 className="mt-5 text-4xl leading-[1.05] font-semibold sm:text-5xl">
            Spanish heritage. <span className="text-white/45">Engineered for every home.</span>
          </h2>
          <p className="mt-7 text-lg leading-relaxed text-white/65">
            Headquartered in Barcelona, Palson has spent decades designing appliances for European homes — clean lines and
            considered details, tested for performance and durability so every product does its job day after day.
          </p>
          <p className="mt-5 text-lg leading-relaxed text-white/65">
            Today the range spans more than 230 products, supported by six international offices and a network of retail and
            wholesale partners across Europe and the Middle East.
          </p>
          <Button to="/company-profile" variant="light" className="mt-10">
            About the company
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
