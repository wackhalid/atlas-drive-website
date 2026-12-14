
import Logo from './Logo.jsx'
import { Link } from 'react-router-dom'
import { business } from '../data/business.js'
import { services } from '../data/services.js'
import { getPublishedRoutes } from '../data/routes.js'
import { useLanguage } from '../context/LanguageContext.jsx'
import { t } from '../data/translations.js'

export default function Footer() {
  const { lang } = useLanguage()
  const ui = t.ui[lang]
  const partners = t.partners[lang]

  return (
    <footer className="bg-char text-sand/50 py-12 border-t border-gold/10">
      <div className="max-w-6xl mx-auto px-5 md:px-8 grid md:grid-cols-4 gap-10">
        <div className="flex items-start gap-3">
          <Logo className="w-9 h-9" />
          <div>
            <p className="font-mark text-gold text-xs tracking-widest2">ATLAS DRIVE</p>
            <p className="font-body text-[11px] text-sand/40 max-w-xs mt-2">
              {t.footer[lang]}
            </p>
          </div>
        </div>

        <div>
          <h3 className="font-mark text-gold text-[10px] tracking-widest2 uppercase mb-4">
            {ui.footerServices}
          </h3>
          {services.map((service) => (
            <Link
              key={service.slug}
              to={`/services/${service.slug}`}
              className="block text-xs text-sand/55 hover:text-gold mb-2"
            >
              {service.title}
            </Link>
          ))}
        </div>

        <div>
          <h3 className="font-mark text-gold text-[10px] tracking-widest2 uppercase mb-4">
            {ui.footerRoutes}
          </h3>
          {getPublishedRoutes().slice(0, 6).map((route) => (
            <Link
              key={route.slug}
              to={`/routes/${route.slug}`}
              className="block text-xs text-sand/55 hover:text-gold mb-2"
            >
              {route.origin} to {route.destination}
            </Link>
          ))}
        </div>

        <div>
          <h3 className="font-mark text-gold text-[10px] tracking-widest2 uppercase mb-4">
            {ui.footerContact}
          </h3>
          <a
            href={`mailto:${business.email}`}
            className="block text-xs text-sand/55 hover:text-gold mb-2"
          >
            {business.email}
          </a>
          <a
            href={`tel:${business.phone}`}
            className="block text-xs text-sand/55 hover:text-gold mb-2"
          >
            {business.phoneDisplay}
          </a>
          <p className="text-xs text-sand/45">{business.address}</p>
        </div>
      </div>

      {/* HolidayCab Partner Badges */}
      <div className="max-w-6xl mx-auto px-5 md:px-8 mt-10 text-center">
        <h3 className="font-mark text-gold text-[10px] tracking-widest2 uppercase mb-5">
          {partners.title}
        </h3>

        <div className="flex flex-wrap justify-center items-center gap-8">
          <a
            href="https://holidaycab.com/marrakesh?via=SUP70926492"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-block',
              textAlign: 'center',
              textDecoration: 'none',
              color: 'inherit',
              font: '13px/1.4 sans-serif'
            }}
          >
            <img
              src="https://holidaycab.com/badge/partner.svg?s=SUP70926492"
              alt="HolidayCab partner - Marrakesh"
              width="280"
              height="84"
              loading="lazy"
              style={{ display: 'block', margin: '0 auto 4px' }}
            />
            {partners.partner1}
          </a>

          <a
            href="https://holidaycab.com/destinations/esu?via=SUP70926492"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-block',
              textAlign: 'center',
              textDecoration: 'none',
              color: 'inherit',
              font: '13px/1.4 sans-serif'
            }}
          >
            <img
              src="https://holidaycab.com/badge/partner.svg?s=SUP70926492"
              alt="HolidayCab partner - Essaouira"
              width="280"
              height="84"
              loading="lazy"
              style={{ display: 'block', margin: '0 auto 4px' }}
            />
            {partners.partner2}
          </a>
        </div>
      </div>

      <p className="max-w-6xl mx-auto px-5 md:px-8 mt-10 text-[11px] text-sand/35">
        © {new Date().getFullYear()} Atlas Drive · Marrakech, Morocco
      </p>
    </footer>
  )
}
