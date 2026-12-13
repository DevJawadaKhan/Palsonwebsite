import { useCallback, useMemo, useState } from 'react'
import { videos, gallery, seo, imageSeo } from '../data/site.js'
import usePageMeta from '../hooks/usePageMeta.js'
import PageHero from '../components/ui/PageHero.jsx'
import SectionHeader from '../components/ui/SectionHeader.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import Button from '../components/ui/Button.jsx'
import YouTubeEmbed from '../components/media/YouTubeEmbed.jsx'
import Lightbox from '../components/media/Lightbox.jsx'

const albums = ['All', ...new Set(gallery.map((g) => g.album))]

export default function Media() {
  usePageMeta(seo.media)
  const [album, setAlbum] = useState('All')
  const [active, setActive] = useState(null)

  const images = useMemo(() => (album === 'All' ? gallery : gallery.filter((g) => g.album === album)), [album])
  // Photos from the same event sit under their own heading; the rest stay in one flowing grid.
  const groups = useMemo(
    () =>
      images.reduce((acc, img, i) => {
        const last = acc[acc.length - 1]
        if (last && last.event === img.event) last.items.push({ img, i })
        else acc.push({ event: img.event, items: [{ img, i }] })
        return acc
      }, []),
    [images],
  )
  const close = useCallback(() => setActive(null), [])

  return (
    <>
      <PageHero
        eyebrow="Media"
        title="Story line."
        intro="Product films, demos and the Palson story — plus product photography and moments from our events."
      >
        <Button href="#videos">Watch videos</Button>
        <Button href="#gallery" variant="outline" icon={null}>
          View the gallery
        </Button>
      </PageHero>

      <section id="videos" className="scroll-mt-24 py-24 sm:py-32">
        <div className="container-x">
          <SectionHeader eyebrow="Motion" title="Videos." />
          <div className="mt-14 grid gap-10 md:grid-cols-2">
            {videos.map((v, i) => (
              <Reveal key={v.id} delay={i * 100}>
                <YouTubeEmbed id={v.id} title={v.title} />
                <h3 className="mt-6 text-2xl font-semibold">{v.title}</h3>
                <p className="mt-2 text-muted">{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="scroll-mt-24 border-t border-line py-24 sm:py-32">
        <div className="container-x">
          <SectionHeader
            eyebrow="Stillness"
            title="Gallery."
            intro="Product photography and brand visuals. Select any image to view it full size."
            action={
              <div role="group" aria-label="Filter gallery" className="flex flex-wrap gap-1 rounded-full bg-white p-1.5 ring-1 ring-black/5">
                {albums.map((a) => (
                  <button
                    key={a}
                    type="button"
                    aria-pressed={album === a}
                    onClick={() => setAlbum(a)}
                    className={`h-10 rounded-full px-5 text-sm font-semibold transition-colors ${
                      album === a ? 'bg-ink text-white' : 'text-muted hover:text-ink'
                    }`}
                  >
                    {a}
                  </button>
                ))}
              </div>
            }
          />

          {groups.map((g, gi) => (
            <div key={g.items[0].img.src} className={gi === 0 ? 'mt-14' : 'mt-14 border-t border-line pt-14'}>
              {g.event && <h3 className="mb-6 text-2xl font-semibold sm:text-3xl">{g.event}</h3>}
              <ul className="grid auto-rows-[220px] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[260px] sm:gap-4 lg:grid-cols-4">
                {g.items.map(({ img, i }) => (
                  <li key={img.src} className={img.wide ? 'col-span-2' : ''}>
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      className="group relative block size-full overflow-hidden rounded-[20px] bg-white ring-1 ring-black/5"
                      aria-label={`View image: ${img.alt}`}
                    >
                      <img
                        src={img.src}
                        alt={img.alt}
                        title={imageSeo(img).title}
                        loading="lazy"
                        decoding="async"
                        className={`size-full transition-transform duration-700 ease-out-soft group-hover:scale-105 ${
                          img.album === 'Products' && !img.wide ? 'bg-white object-contain p-4' : 'object-cover'
                        }`}
                      />
                      <span className="absolute inset-x-3 bottom-3 translate-y-2 rounded-full bg-white/95 px-3 py-1.5 text-left text-xs font-medium opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                        {img.event ?? img.album}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <Lightbox images={images} index={active} onClose={close} onChange={setActive} />
    </>
  )
}
