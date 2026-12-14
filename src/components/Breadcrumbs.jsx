import { Link } from 'react-router-dom'
import { t } from '../data/translations.js'
import { useLanguage } from '../context/LanguageContext.jsx'
export default function Breadcrumbs({ items }) { const { lang } = useLanguage(); return <nav aria-label="Breadcrumb" className="max-w-6xl mx-auto px-5 md:px-8 pt-28 pb-5 text-xs text-ink/55"><Link to="/" className="hover:text-gold-dark">{t.ui[lang].home}</Link>{items.map((item) => <span key={item.label}> <span className="mx-2 text-gold-dark">/</span>{item.to ? <Link to={item.to} className="hover:text-gold-dark">{item.label}</Link> : item.label}</span>)}</nav> }
