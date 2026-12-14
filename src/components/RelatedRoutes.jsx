import { Link } from 'react-router-dom'
import { getRoute, getStartingPrice } from '../data/routes.js'
import { t } from '../data/translations.js'
import { useLanguage } from '../context/LanguageContext.jsx'
export default function RelatedRoutes({ slugs = [] }) { const { lang } = useLanguage(); const ui = t.ui[lang]; return <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{slugs.map((slug) => { const route = getRoute(slug); if (!route) return null; return <Link key={slug} to={`/routes/${slug}`} className="border border-gold/20 rounded-lg p-6 hover:border-gold/60 transition-colors"><p className="font-display text-xl text-ink">{route.origin} {ui.connector} {route.destination}</p><p className="text-sm text-gold-dark mt-3">{t.routePage[lang].from} {getStartingPrice(route)} MAD →</p></Link> })}</div> }
