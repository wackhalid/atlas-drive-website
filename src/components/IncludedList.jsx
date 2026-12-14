import { included } from '../data/included.js'
import { t } from '../data/translations.js'
import { useLanguage } from '../context/LanguageContext.jsx'
export default function IncludedList({ keys }) { const { lang } = useLanguage(); const labels = t.included[lang]; return <ul className="grid sm:grid-cols-2 gap-3">{included.filter((item) => keys.includes(item.key) && item.confirmed === true).map((item) => <li key={item.key} className="flex gap-3 items-start text-sm text-ink/70"><span className="text-gold-dark">✓</span>{labels[item.key]}</li>)}</ul> }
