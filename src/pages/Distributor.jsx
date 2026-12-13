import { distributorPerks, partnerReasons, steps, applicantChecklist, faqs, catalogues, contact, seo } from '../data/site.js'
import { pdfDoc } from '../lib/pdf.js'
import usePageMeta from '../hooks/usePageMeta.js'
import Reveal from '../components/ui/Reveal.jsx'
import Button from '../components/ui/Button.jsx'
import Icon from '../components/ui/Icon.jsx'
import SectionHeader from '../components/ui/SectionHeader.jsx'
import Categories from '../components/sections/Categories.jsx'
import ApplicationForm from '../components/distributor/ApplicationForm.jsx'
import { Link } from 'react-router-dom'

const reasonIcons = ['map', 'megaphone', 'shield', 'box']

export default function Distributor() {
  usePageMeta(seo.distributor)

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div aria-hidden="true" className="pointer-events-none absolute -top-24 right-[-10%] size-[520px] rounded-full bg-brand/[0.08] blur-3xl" />
        <div className="container-x relative grid items-center gap-12 pt-14 pb-20 sm:pt-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <Reveal>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-muted">
              <Link to="/" className="hover:text-ink">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-ink">Distributors</span>
            </nav>
            <h1 className="mt-8 text-5xl leading-[0.98] font-semibold sm:text-7xl">
              Become a Palson <span className="text-brand">distributor.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
              Sell Palson household appliances in your market, with product, marketing and after-sales support from our team.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href="#apply" variant="brand">
                Apply now
              </Button>
              <Button href={pdfDoc('', catalogues[0].file).fallback} variant="outline" icon="download">
                Download catalogue
              </Button>
            </div>
          </Reveal>

          <Reveal delay={150} className="rounded-[28px] bg-night p-8 text-white shadow-[0_30px_80px_-30px_rgba(22,22,24,0.5)] sm:p-10">
            <h2 className="text-xl font-medium">What you get</h2>
            <ul className="mt-6 space-y-5">
              {distributorPerks.map((p) => (
                <li key={p} className="flex gap-4">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand">
                    <Icon name="check" size={15} strokeWidth={2.5} />
                  </span>
                  <span className="text-white/85">{p}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="container-x">
          <SectionHeader eyebrow="Why partner with Palson" title="Built for long-term partnerships." />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {partnerReasons.map((r, i) => (
              <Reveal key={r.title} delay={i * 80} className="rounded-[24px] bg-white p-8 ring-1 ring-black/5">
                <span className="grid size-12 place-items-center rounded-2xl bg-brand/10 text-brand">
                  <Icon name={reasonIcons[i]} size={22} />
                </span>
                <h3 className="mt-8 text-xl font-semibold">{r.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{r.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white py-24 sm:py-32">
        <div className="container-x">
          <SectionHeader eyebrow="What you can distribute" title="A complete household range." intro="More than 230 products across three categories." />
          <div className="mt-14">
            <Categories />
          </div>
        </div>
      </section>

      <section className="bg-night py-24 text-white sm:py-32">
        <div className="container-x">
          <SectionHeader dark eyebrow="How it works" title="Four steps from application to first order." />
          <ol className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 100} className="relative">
                <div className="flex items-center gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full border border-white/20 font-display text-lg font-semibold">
                    {i + 1}
                  </span>
                  {i < steps.length - 1 && <span aria-hidden="true" className="hidden h-px flex-1 bg-white/15 lg:block" />}
                </div>
                <h3 className="mt-8 text-2xl font-semibold">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-white/60">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section id="apply" className="scroll-mt-20 py-24 sm:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">Apply</p>
            <h2 className="mt-5 text-4xl leading-[1.05] font-semibold sm:text-5xl">Apply to become a distributor.</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">Tell us about your business. We reply to every application.</p>
            <h3 className="mt-10 text-sm font-semibold">We work best with partners who have:</h3>
            <ul className="mt-4 space-y-3">
              {applicantChecklist.map((c) => (
                <li key={c} className="flex gap-3 text-muted">
                  <Icon name="check" size={20} strokeWidth={2.25} className="shrink-0 text-brand" />
                  {c}
                </li>
              ))}
            </ul>
            <div className="mt-10 rounded-2xl border border-line p-6">
              <p className="text-sm text-muted">Prefer to talk first?</p>
              <a href={`mailto:${contact.email}`} className="mt-1 block font-semibold hover:text-brand">
                {contact.email}
              </a>
              <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="block font-semibold hover:text-brand">
                {contact.phone}
              </a>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <ApplicationForm />
          </Reveal>
        </div>
      </section>

      <section className="border-t border-line bg-white py-24 sm:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeader eyebrow="FAQ" title="Questions from new distributors." className="lg:sticky lg:top-28 lg:self-start" />
          <Reveal className="divide-y divide-line border-y border-line">
            {faqs.map((f) => (
              <details key={f.q} className="group py-2">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-cream transition-transform duration-300 group-open:rotate-45">
                    <Icon name="plus" size={18} />
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  )
}
