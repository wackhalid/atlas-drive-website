import About from '../components/About.jsx'
import Seo from '../components/Seo.jsx'
import Breadcrumbs from '../components/Breadcrumbs.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import { t } from '../data/translations.js'
export default function AboutPage() { const { lang } = useLanguage(); return <><Seo title="About Atlas Drive | Morocco Transport" description="Learn about Atlas Drive private transportation based in Marrakech, Morocco." path="/about" /><Breadcrumbs items={[{ label: t.about[lang].title }]} /><About lang={lang} /></> }
