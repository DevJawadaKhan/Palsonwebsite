import { useEffect, useState } from 'react'
import {
  profiles,
  seo,
  contact,
  videos,
  companyFacts,
  milestones,
  mission,
  vision,
  certifications,
  testingLabs,
  awards,
  markets,
  salesChannels,
  strategyPillars,
} from '../data/site.js'
import { pdfDoc, preloadPdfjs } from '../lib/pdf.js'
import usePageMeta from '../hooks/usePageMeta.js'
import PageHero from '../components/ui/PageHero.jsx'
import SectionHeader from '../components/ui/SectionHeader.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import Button from '../components/ui/Button.jsx'
import Icon from '../components/ui/Icon.jsx'
import StatsBand from '../components/sections/StatsBand.jsx'
import Features from '../components/sections/Features.jsx'
import DistributorBand from '../components/sections/DistributorBand.jsx'
import DocumentCover from '../components/DocumentCover.jsx'
import DocumentCard from '../components/pdf/DocumentCard.jsx'
import PdfViewer from '../components/pdf/PdfViewer.jsx'
import YouTubeEmbed from '../components/media/YouTubeEmbed.jsx'

const profileFilm = videos.find((v) => v.title.includes('Company Profile')) ?? videos[0]
const coverTones = ['brand', 'ink', 'sand']
const countryCount = markets.reduce((n, m) => n + m.countries.length, 0)

export default function CompanyProfile() {
  usePageMeta(seo.companyProfile)
  const [open, setOpen] = useState(null)

  useEffect(preloadPdfjs, [])

  return (
    <>
      <PageHero
        eyebrow="Company Profile 2024"
        title="Everyday living, made easy since 1979."
        intro="From a modest household brand in Spain to a home essential across Europe and the Middle East: 40+ years, 230+ products and six international offices."
      >
        <Button href="#film" icon="play">
          Watch the film
        </Button>
        <Button href="#documents" variant="outline" icon={null}>
          Company profile PDFs
        </Button>
      </PageHero>

      <section id="documents" className="scroll-mt-24 pt-16 pb-24 sm:pt-20 sm:pb-28">
        <div className="container-x">
          <SectionHeader
            eyebrow="Documents"
            title="Company profile PDFs."
            intro="Our story, facilities and range, as presented to partners over the years. Read them here or download a copy."
          />
          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {profiles.map((p, i) => {
              const cover = <DocumentCover year={p.year} label="Company profile" tone={coverTones[i % coverTones.length]} />
              return (
                <Reveal key={p.year} delay={i * 100}>
                  {p.file ? (
                    <DocumentCard doc={pdfDoc(p.title, p.file, p.size)} onOpen={setOpen} cover={cover} />
                  ) : (
                    <a href={`mailto:${contact.email}?subject=${encodeURIComponent(`Request: ${p.title}`)}`} className="group block">
                      <div className="transition-transform duration-500 ease-out-soft group-hover:-translate-y-1.5">{cover}</div>
                      <h3 className="mt-5 text-xl font-semibold">{p.title}</h3>
                      <p className="mt-1 text-sm text-muted">PDF · available on request</p>
                      <span className="mt-4 inline-flex h-10 items-center gap-2 rounded-full border border-ink/15 px-4 text-sm font-semibold transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-white">
                        <Icon name="mail" size={16} />
                        Request by email
                      </span>
                    </a>
                  )}
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section id="film" className="scroll-mt-24 bg-night py-20 text-white sm:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-brand uppercase before:h-px before:w-6 before:bg-current">
              Company profile film
            </p>
            <h2 className="mt-5 text-4xl leading-[1.05] font-semibold sm:text-5xl">The Palson story, in motion.</h2>
            <p className="mt-6 text-lg leading-relaxed text-white/65">{profileFilm.text}</p>
          </Reveal>
          <Reveal delay={120}>
            <YouTubeEmbed id={profileFilm.id} title={profileFilm.title} />
          </Reveal>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow">Who we are</p>
            <h2 className="mt-5 text-4xl leading-[1.05] font-semibold sm:text-5xl">Simplifying everyday living with meaningful innovation.</h2>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted">
              <p>
                Palson has paved the way for quality, innovative appliances since 1979. Built on novel thinking, progressive
                engineering and precision manufacturing, the brand continues to earn the loyalty of millions of consumers whose
                everyday lives it makes easier.
              </p>
              <p>
                From our headquarters in Barcelona we design kitchen appliances, personal-care products and home appliances, and
                bring them to homes through retail, wholesale and online partners across Europe, the Middle East, Africa and South
                Asia.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <dl className="divide-y divide-line rounded-[28px] bg-white px-7 ring-1 ring-black/5 sm:px-9">
              {companyFacts.map((f) => (
                <div key={f.label} className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <dt className="text-sm font-medium text-muted">{f.label}</dt>
                  <dd className="text-lg font-semibold sm:text-right">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <StatsBand />

      <section className="py-24 sm:py-32">
        <div className="container-x">
          <SectionHeader eyebrow="Our history" title="From hair dryers to the whole home." />
          <ol className="mt-14 grid gap-px overflow-hidden rounded-[28px] bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-5">
            {milestones.map((m, i) => (
              <Reveal as="li" key={m.title} delay={i * 80} className="flex flex-col bg-white p-7">
                <p className="font-display text-3xl font-semibold text-brand">{m.year}</p>
                <h3 className="mt-6 text-lg font-semibold">{m.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{m.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-brand py-24 text-white sm:py-28">
        <div className="container-x grid gap-12 md:grid-cols-2 md:gap-16">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.18em] text-white/70 uppercase">Mission</p>
            <p className="mt-5 font-display text-3xl leading-tight font-semibold sm:text-4xl">{mission}</p>
          </Reveal>
          <Reveal delay={120}>
            <p className="text-xs font-semibold tracking-[0.18em] text-white/70 uppercase">Vision</p>
            <p className="mt-5 font-display text-3xl leading-tight font-semibold sm:text-4xl">{vision}</p>
          </Reveal>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="container-x">
          <SectionHeader eyebrow="What we stand for" title="Designed with intent. Built to last." />
          <div className="mt-14">
            <Features />
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white py-24 sm:py-32">
        <div className="container-x">
          <SectionHeader
            eyebrow="Quality"
            title="Tested, certified, guaranteed."
            intro="Our R&D team tests samples from every production batch, and our appliances carry European and GCC certifications. Every Palson product is backed by an international replacement warranty."
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            <Reveal className="rounded-[24px] bg-cream p-7 sm:p-8">
              <Icon name="shield" size={28} className="text-brand" />
              <h3 className="mt-6 text-xl font-semibold">Certifications</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {certifications.map((c) => (
                  <li key={c} className="rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold ring-1 ring-line">
                    {c}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={100} className="rounded-[24px] bg-cream p-7 sm:p-8">
              <Icon name="engineering" size={28} className="text-brand" />
              <h3 className="mt-6 text-xl font-semibold">Tested by</h3>
              <ul className="mt-5 space-y-3">
                {testingLabs.map((l) => (
                  <li key={l} className="flex items-center gap-3 text-[15px]">
                    <Icon name="check" size={18} className="shrink-0 text-brand" />
                    {l}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={200} className="rounded-[24px] bg-cream p-7 sm:p-8">
              <Icon name="heritage" size={28} className="text-brand" />
              <h3 className="mt-6 text-xl font-semibold">Awards</h3>
              <ul className="mt-5 space-y-3">
                {awards.map((a) => (
                  <li key={a} className="flex items-center gap-3 text-[15px]">
                    <Icon name="check" size={18} className="shrink-0 text-brand" />
                    {a}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="container-x">
          <SectionHeader
            eyebrow="Our network"
            title={`Sold in ${countryCount} countries across ${markets.length} regions.`}
            intro="Our distributors supply retail outlets, dealers and online stores in every market we serve."
            action={
              <Button to="/distributor" variant="outline">
                Become a distributor
              </Button>
            }
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {markets.map((m, i) => (
              <Reveal key={m.region} delay={i * 80} className="rounded-[24px] bg-white p-7 ring-1 ring-black/5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-xl font-semibold">{m.region}</h3>
                  <span className="text-sm font-semibold text-brand">{m.countries.length}</span>
                </div>
                <ul className="mt-5 space-y-2 text-[15px] text-muted">
                  {m.countries.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-6 rounded-[24px] bg-night p-7 text-white sm:p-9">
            <p className="text-xs font-semibold tracking-[0.18em] text-white/60 uppercase">Where you’ll find Palson</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {salesChannels.map((c) => (
                <li key={c} className="rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-medium">
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-line bg-white py-24 sm:py-32">
        <div className="container-x">
          <SectionHeader eyebrow="Brand strategy 2023–2025" title="Reinventing Palson for the modern consumer." />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {strategyPillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 100} className="rounded-[24px] bg-cream p-7 sm:p-8">
                <span className="grid size-12 place-items-center rounded-2xl bg-brand text-white">
                  <Icon name={p.icon} size={24} />
                </span>
                <h3 className="mt-8 text-xl font-semibold">{p.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="headquarters" className="scroll-mt-24 border-t border-line bg-white py-24 sm:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <p className="eyebrow">Headquarters</p>
            <h2 className="mt-5 text-4xl leading-[1.05] font-semibold sm:text-5xl">Collbató, Barcelona.</h2>
            <dl className="mt-10 divide-y divide-line border-y border-line">
              <div className="flex gap-5 py-6">
                <dt className="sr-only">Address</dt>
                <Icon name="pin" size={22} className="mt-0.5 shrink-0 text-brand" />
                <dd className="text-lg leading-relaxed">
                  {contact.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </dd>
              </div>
              <div className="flex gap-5 py-6">
                <dt className="sr-only">Phone</dt>
                <Icon name="phone" size={22} className="mt-0.5 shrink-0 text-brand" />
                <dd className="text-lg">
                  <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="hover:text-brand">
                    {contact.phone}
                  </a>
                </dd>
              </div>
              <div className="flex gap-5 py-6">
                <dt className="sr-only">Email</dt>
                <Icon name="mail" size={22} className="mt-0.5 shrink-0 text-brand" />
                <dd className="text-lg">
                  <a href={`mailto:${contact.email}`} className="hover:text-brand">
                    {contact.email}
                  </a>
                </dd>
              </div>
            </dl>
            <Button
              href={contact.map.link}
              variant="outline"
              icon="arrowUpRight"
              className="mt-10"
            >
              Open in Google Maps
            </Button>
          </Reveal>
          <Reveal delay={120} className="min-h-[360px] overflow-hidden rounded-[24px] bg-sand ring-1 ring-black/5">
            <iframe
              title="Map of Palson headquarters"
              src={contact.map.embed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="size-full min-h-[360px] grayscale-[0.4]"
            />
          </Reveal>
        </div>
      </section>

      <DistributorBand />

      {open && <PdfViewer doc={open} onClose={() => setOpen(null)} />}
    </>
  )
}
