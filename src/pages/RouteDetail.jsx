import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { getRoute } from '../data/routes.js'
import { t } from '../data/translations.js'
import { useLanguage } from '../context/LanguageContext.jsx'
import Seo from '../components/Seo.jsx'
import Breadcrumbs from '../components/Breadcrumbs.jsx'
import RouteHero from '../components/RouteHero.jsx'
import RouteFacts from '../components/RouteFacts.jsx'
import RoutePricing from '../components/RoutePricing.jsx'
import IncludedList from '../components/IncludedList.jsx'
import BookingForm from '../components/BookingForm.jsx'
import Reviews from '../components/Reviews.jsx'
import RelatedRoutes from '../components/RelatedRoutes.jsx'
import CtaBand from '../components/CtaBand.jsx'
import { trackEvent } from '../lib/analytics.js'

function fill(template, route) { return template.replaceAll('{from}', route.origin).replaceAll('{to}', route.destination) }

function RouteNotFound() { const { lang } = useLanguage(); return <section className="min-h-[70vh] pt-40 text-center"><h1 className="font-display text-5xl text-ink">{t.routePage[lang].notFoundTitle}</h1><p className="mt-4 text-ink/60">{t.routePage[lang].notFoundBody}</p></section> }

export default function RouteDetail() {
  const { slug } = useParams()
  const route = getRoute(slug)
  const { lang } = useLanguage()
  const c = t.routePage[lang]
  const content = t.routeContent[lang]
  const isEn = lang === 'en' || !content || Object.keys(content).length === 0

  useEffect(() => { if (route) trackEvent('route_page_view', { slug: route.slug }) }, [route])

  if (!route) return <RouteNotFound />

  const intro = isEn ? route.intro : fill(content.intro, route)
  const about = isEn ? route.about : [fill(content.about1, route), fill(content.about2, route)]
  const stops = isEn ? route.stops : fill(content.stops, route)
  const faqs = isEn ? route.faqs : [
    { q: fill(content.faq1q, route), a: content.faq1a },
    { q: content.faq2q, a: content.faq2a },
    { q: content.faq3q, a: content.faq3a },
    { q: fill(content.faq4q, route), a: content.faq4a },
  ]
  const title = isEn ? route.seo.title : fill(content.seoTitle, route)
  const description = isEn ? route.seo.description : fill(content.seoDesc, route)

  return <>
    <Seo title={title} description={description} path={`/routes/${route.slug}`} />
    <Breadcrumbs items={[{ label: t.ui[lang].routes, to: '/routes' }, { label: `${route.origin} ${t.ui[lang].connector} ${route.destination}` }]} />
    <RouteHero route={route} intro={intro} />
    <RouteFacts route={route} />
    <main className="max-w-5xl mx-auto px-5 md:px-8 py-10 space-y-16">
      <section><h2 className="font-display text-4xl text-ink mb-6">{c.about}</h2>{about.map((paragraph) => <p key={paragraph} className="text-ink/70 leading-relaxed mb-4">{paragraph}</p>)}</section>
      <section><h2 className="font-display text-4xl text-ink mb-6">{c.vehicle}</h2><RoutePricing route={route} /></section>
      <section><h2 className="font-display text-4xl text-ink mb-6">{c.included}</h2><IncludedList keys={['private','driver','door','ac','water','wifi','childSeat','flight','tolls']} /></section>
      <section><h2 className="font-display text-4xl text-ink mb-6">{c.pickup}</h2><p className="text-ink/70 leading-relaxed">{isEn ? route.pickup : content.pickup}</p></section>
      <section><h2 className="font-display text-4xl text-ink mb-6">{c.stops}</h2><p className="text-ink/70 leading-relaxed">{stops}</p></section>
      <section><h2 className="font-display text-4xl text-ink mb-6">{c.book}</h2><BookingForm route={route} /></section>
      <section><h2 className="font-display text-4xl text-ink mb-6">{c.reviewsTitle}</h2><Reviews limit={3} /></section>
      <section><h2 className="font-display text-4xl text-ink mb-6">{c.faq}</h2><div className="space-y-3">{faqs.map((faq) => <details key={faq.q} className="border border-ink/15 rounded-lg p-5"><summary className="font-display text-xl text-ink cursor-pointer">{faq.q}</summary><p className="text-sm text-ink/70 leading-relaxed mt-3">{faq.a}</p></details>)}</div></section>
      <section><h2 className="font-display text-4xl text-ink mb-6">{c.related}</h2><RelatedRoutes slugs={route.related} /></section>
    </main>
    <CtaBand />
  </>
}
