import usePageMeta from '../hooks/usePageMeta.js'
import Button from '../components/ui/Button.jsx'

export default function NotFound() {
  usePageMeta({ title: 'Page not found | Palson', description: 'This page could not be found. Browse the Palson catalogue or return to the home page.', path: '/404', noindex: true })

  return (
    <section className="container-x flex min-h-[70svh] flex-col items-start justify-center py-24">
      <p className="font-display text-[clamp(6rem,20vw,14rem)] leading-none font-semibold text-brand">404</p>
      <h1 className="mt-6 text-4xl font-semibold sm:text-5xl">This page has moved or no longer exists.</h1>
      <p className="mt-5 max-w-lg text-lg text-muted">The link may be from our old website. Try one of these instead.</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Button to="/">Back to home</Button>
        <Button to="/catalogue" variant="outline" icon={null}>
          Catalogue
        </Button>
      </div>
    </section>
  )
}
