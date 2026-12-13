import { useState } from 'react'
import { distributorPerks } from '../../data/site.js'
import Button from '../ui/Button.jsx'
import Icon from '../ui/Icon.jsx'
import Reveal from '../ui/Reveal.jsx'

// The right column shows the handshake artwork, or the perks list if `image` is cleared or fails to load.
export default function DistributorBand({ image = '/images/distributor-handshake.webp' }) {
  const [imageFailed, setImageFailed] = useState(false)
  const showImage = image && !imageFailed

  return (
    <section className="container-x py-20 sm:py-28">
      <Reveal className="relative isolate overflow-hidden rounded-[32px] bg-brand-dark px-6 py-14 text-white sm:px-12 sm:py-20 lg:px-16">
        {/* Concentric rings, echoing a dial. */}
        <svg
          aria-hidden="true"
          viewBox="0 0 400 400"
          fill="none"
          stroke="currentColor"
          className="pointer-events-none absolute top-1/2 right-[-18%] -z-10 size-[760px] -translate-y-1/2 text-white/10"
        >
          <circle cx="200" cy="200" r="196" />
          <circle cx="200" cy="200" r="150" />
          <circle cx="200" cy="200" r="104" />
          {Array.from({ length: 24 }, (_, i) => (
            <line key={i} x1="200" y1="4" x2="200" y2={i % 2 ? 14 : 24} strokeWidth="2" transform={`rotate(${i * 15} 200 200)`} />
          ))}
        </svg>
        <div aria-hidden="true" className="absolute -top-32 -left-32 -z-10 size-96 rounded-full bg-brand blur-3xl" />

        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-white/70 uppercase before:h-px before:w-6 before:bg-current">
              Distributor network
            </p>
            <h2 className="mt-5 text-5xl leading-[0.98] font-semibold sm:text-6xl">Become a Palson distributor.</h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-white/80">
              If you supply retailers or import home appliances, apply and our team will contact you about your region and
              terms.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button to="/distributor#apply" variant="light">
                Apply to distribute
              </Button>
              <Button to="/distributor" variant="outlineLight" icon={null}>
                How it works
              </Button>
            </div>
          </div>

          {showImage ? (
            <img
              src={image}
              alt="Two business partners shaking hands in a warehouse: Become a Palson distributor, a partnership built on trust"
              title="Become a Palson distributor | Palson"
              loading="lazy"
              decoding="async"
              onError={() => setImageFailed(true)}
              className="mx-auto aspect-square w-full max-w-[520px] rounded-3xl object-cover shadow-2xl ring-1 ring-white/15"
            />
          ) : (
          <div className="rounded-3xl border border-white/15 bg-black/15 p-7 backdrop-blur-sm sm:p-9">
            <h3 className="text-lg font-medium text-white/90">What distributors get</h3>
            <ul className="mt-5 divide-y divide-white/15">
              {distributorPerks.map((p) => (
                <li key={p} className="flex gap-4 py-4 text-[15px]">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-white text-brand-dark">
                    <Icon name="check" size={14} strokeWidth={2.5} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
          )}
        </div>
      </Reveal>
    </section>
  )
}
