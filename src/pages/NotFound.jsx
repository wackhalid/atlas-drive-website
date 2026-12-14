import { Link } from 'react-router-dom'
import { t } from '../data/translations.js'
import { useLanguage } from '../context/LanguageContext.jsx'
import { buildWhatsAppLink } from '../lib/whatsapp.js'
export default function NotFound() { const { lang } = useLanguage(); const ui = t.ui[lang]; return <main className="min-h-[75vh] pt-40 text-center px-5"><p className="font-mark text-gold-dark text-xs tracking-widest2 uppercase">404</p><h1 className="font-display text-5xl text-ink mt-3">{ui.notFoundTitle}</h1><p className="text-ink/60 mt-4">{ui.notFoundBody}</p><div className="flex justify-center gap-3 mt-8"><Link to="/" className="px-6 py-3 bg-gold text-ink rounded-full font-semibold">{ui.home}</Link><Link to="/routes" className="px-6 py-3 border border-gold/50 text-gold-dark rounded-full">{ui.routes}</Link><a href={buildWhatsAppLink({ route:'' })} className="px-6 py-3 border border-ink/20 text-ink rounded-full">WhatsApp</a></div></main> }
