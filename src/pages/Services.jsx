import { Link } from 'react-router-dom'
import { services } from '../data/services.js'
import { t } from '../data/translations.js'
import { useLanguage } from '../context/LanguageContext.jsx'
import Seo from '../components/Seo.jsx'
import Breadcrumbs from '../components/Breadcrumbs.jsx'
import CtaBand from '../components/CtaBand.jsx'
export default function Services() { const { lang } = useLanguage(); const copy = t.servicesPage[lang]; const titles = t.serviceList[lang] || {}; return <><Seo title="Private Transport Services in Morocco | Atlas Drive" description="Explore private airport transfers, day trips, chauffeur service and multi-day transportation with Atlas Drive." path="/services" /><Breadcrumbs items={[{ label: copy.title }]} /><main className="max-w-6xl mx-auto px-5 md:px-8 pb-20"><h1 className="font-display text-5xl text-ink mb-4">{copy.title}</h1><p className="max-w-2xl text-ink/65 leading-relaxed mb-12">{copy.subtitle}</p><div className="grid md:grid-cols-2 gap-6">{services.map((service) => { const local = titles[service.slug] || {}; return <Link key={service.slug} to={`/services/${service.slug}`} className="border border-gold/20 rounded-lg p-8 hover:border-gold/60"><h2 className="font-display text-3xl text-ink">{local.title || service.title}</h2><p className="text-ink/65 mt-3">{local.intro || service.intro}</p><span className="inline-block mt-6 text-sm text-gold-dark">{copy.explore}</span></Link> })}</div></main><CtaBand /></> }
