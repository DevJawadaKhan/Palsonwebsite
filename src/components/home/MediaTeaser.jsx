import { Link } from 'react-router-dom'
import { videos } from '../../data/site.js'
import SectionHeader from '../ui/SectionHeader.jsx'
import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'
import YouTubeEmbed from '../media/YouTubeEmbed.jsx'

export default function MediaTeaser() {
  const film = videos[0]
  return (
    <section className="py-24 sm:py-32">
      <div className="container-x">
        <SectionHeader
          eyebrow="Media"
          title="Palson in motion."
          intro="Product films, events and the Palson story."
          action={
            <Button to="/media" variant="outline">
              Visit the media room
            </Button>
          }
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-[1.6fr_1fr]">
          <Reveal>
            <YouTubeEmbed id={film.id} title={film.title} className="h-full" />
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            <Reveal delay={100}>
              <Link to="/media#gallery" className="group block overflow-hidden rounded-[24px]">
                <img
                  src="/images/products/lineup-studio.webp"
                  alt="Palson kitchen appliance line-up"
                  title="Palson kitchen appliance line-up | Palson"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/9] w-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105"
                />
              </Link>
            </Reveal>
            <Reveal delay={200}>
              <Link to="/media#gallery" className="group relative block overflow-hidden rounded-[24px]">
                <img
                  src="/images/events/stand-wide.jpg"
                  alt="Palson exhibition stand at an international trade fair"
                  title="Palson exhibition stand at an international trade fair | Palson"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/9] w-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105"
                />
                <span className="absolute bottom-4 left-4 rounded-full bg-white/95 px-4 py-2 text-sm font-semibold">
                  View the gallery
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
