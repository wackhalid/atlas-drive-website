import { Link } from 'react-router-dom'
import { getRoute, getStartingPrice } from '../data/routes.js'
import { t } from '../data/translations.js'
import { useLanguage } from '../context/LanguageContext.jsx'
import { useCurrency } from '../context/CurrencyContext.jsx'
export default function RelatedRoutes({ slugs = [] }) { const { lang } = useLanguage(); const { formatPrice } = useCurrency(); const ui = t.ui[lang]; return <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{slugs.map((slug) => { const route = getRoute(slug); if (!route) return null; const price = formatPrice(getStartingPrice(route)); return <Link key={slug} to={`/routes/${slug}`} className="border border-gold/20 rounded-lg p-6 hover:border-gold/60 transition-colors"><p className="font-display text-xl text-ink">{route.origin} {ui.connector} {route.destination}</p><p className="text-sm text-gold-dark mt-3">{t.routePage[lang].from} {price.mad}</p>{price.converted && <p className="text-xs text-ink/55 mt-1">{price.converted}</p>}</Link> })}</div> }
