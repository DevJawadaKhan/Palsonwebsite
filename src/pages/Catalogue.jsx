import { useEffect, useState } from 'react'
import { catalogues, seo } from '../data/site.js'
import { pdfDoc, preloadPdfjs, loadPdfjs } from '../lib/pdf.js'
import usePageMeta from '../hooks/usePageMeta.js'
import PageHero from '../components/ui/PageHero.jsx'
import SectionHeader from '../components/ui/SectionHeader.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import Button from '../components/ui/Button.jsx'
import Icon from '../components/ui/Icon.jsx'
import Categories from '../components/sections/Categories.jsx'
import DistributorBand from '../components/sections/DistributorBand.jsx'
import DocumentCover from '../components/DocumentCover.jsx'
import DocumentCard from '../components/pdf/DocumentCard.jsx'
import PdfViewer from '../components/pdf/PdfViewer.jsx'

const [latest, ...archive] = catalogues
const archiveTones = ['ink', 'sand', 'brand']

const toDoc = (c) => pdfDoc(`Catalogue ${c.year}`, c.file, c.size)

export default function Catalogue() {
  usePageMeta(seo.catalogue)
  const [open, setOpen] = useState(null)
  const latestDoc = toDoc(latest)

  useEffect(preloadPdfjs, [])

  return (
    <>
      <PageHero
        eyebrow="Catalogue"
        title="The full Palson range, in print."
        intro="Read our current catalogue or look back through earlier editions. Every edition is a PDF you can read right here or download."
      />

      <section className="py-20 sm:py-28">
        <div className="container-x">
          <Reveal className="grid overflow-hidden rounded-[32px] bg-white ring-1 ring-black/5 lg:grid-cols-[1.15fr_1fr]">
            <div className="relative min-h-[320px] bg-night">
              <img
                src="/images/products/lineup-studio.webp"
                alt="Palson kitchen appliance line-up"
                title="Palson kitchen appliance line-up | Palson"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 size-full object-cover"
              />
              <span className="absolute top-6 left-6 rounded-full bg-brand px-4 py-1.5 text-xs font-semibold tracking-wider text-white uppercase">
                Latest edition
              </span>
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
              <p className="eyebrow">{latest.edition}</p>
              <h2 className="mt-5 text-5xl leading-none font-semibold sm:text-6xl">Catalogue {latest.year}</h2>
              <p className="mt-6 text-lg leading-relaxed text-muted">
                Our newest line-up of kitchen, personal-care and home-care appliances, with specifications for every model.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <Button onClick={() => setOpen(latestDoc)} onPointerEnter={() => loadPdfjs().catch(() => {})} icon="arrowRight">
                  Read online
                </Button>
                <Button href={latestDoc.src} download={latestDoc.file} variant="outline" icon="download">
                  Download PDF
                </Button>
              </div>
              <p className="mt-5 inline-flex items-center gap-2 text-sm text-muted">
                <Icon name="file" size={18} className="text-brand" />
                PDF · {latest.size} · opens on this page, on phone or desktop
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-24 sm:pb-32">
        <div className="container-x">
          <SectionHeader eyebrow="Archive" title="Earlier editions." />
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {archive.map((c, i) => (
              <Reveal key={c.year} delay={i * 100}>
                <DocumentCard
                  doc={toDoc(c)}
                  meta={c.edition}
                  onOpen={setOpen}
                  cover={<DocumentCover year={c.year} label="Catalogue" tone={archiveTones[i % archiveTones.length]} />}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white py-24 sm:py-32">
        <div className="container-x">
          <SectionHeader
            eyebrow="Inside the catalogue"
            title="What you’ll find."
            intro="Need pricing or the range available in your country? Our distributor team can help."
            action={
              <Button to="/distributor#apply" variant="outline">
                Ask about your market
              </Button>
            }
          />
          <div className="mt-14">
            <Categories linkTo="/media#gallery" />
          </div>
        </div>
      </section>

      <DistributorBand />

      {open && <PdfViewer doc={open} onClose={() => setOpen(null)} />}
    </>
  )
}
