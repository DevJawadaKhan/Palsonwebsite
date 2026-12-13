import { seo } from '../data/site.js'
import usePageMeta from '../hooks/usePageMeta.js'
import Hero from '../components/home/Hero.jsx'
import BrandStory from '../components/home/BrandStory.jsx'
import FeaturedProducts from '../components/home/FeaturedProducts.jsx'
import MediaTeaser from '../components/home/MediaTeaser.jsx'
import StatsBand from '../components/sections/StatsBand.jsx'
import Categories from '../components/sections/Categories.jsx'
import Features from '../components/sections/Features.jsx'
import DistributorBand from '../components/sections/DistributorBand.jsx'
import SectionHeader from '../components/ui/SectionHeader.jsx'
import Button from '../components/ui/Button.jsx'

export default function Home() {
  usePageMeta(seo.home)

  return (
    <>
      <Hero />
      <StatsBand />

      <section className="py-24 sm:py-32">
        <div className="container-x">
          <SectionHeader
            eyebrow="The range"
            title="Three categories. One standard."
            intro="From the kitchen counter to the bathroom shelf, every Palson appliance is built to the same brief: look good, work hard, last."
            action={
              <Button to="/catalogue" variant="outline">
                Browse catalogues
              </Button>
            }
          />
          <div className="mt-14">
            <Categories />
          </div>
        </div>
      </section>

      <BrandStory />
      <FeaturedProducts />

      <section className="border-y border-line bg-white py-24 sm:py-32">
        <div className="container-x">
          <SectionHeader eyebrow="Why Palson" title="Designed with intent. Built to last." />
          <div className="mt-14">
            <Features />
          </div>
        </div>
      </section>

      <MediaTeaser />
      <DistributorBand />
    </>
  )
}
