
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
          <a
            href="https://www.tripadvisor.com/AttractionProductReview-g293734-d34358133-Private_Morocco_Tours_and_Transfers_from_Marrakech-Marrakech_Marrakech_Safi.html"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit our TripAdvisor page"
            title={partners.tripAdvisor}
            style={{
              display: 'inline-flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              width: '84px',
              height: '84px',
              borderRadius: '50%',
              background: '#34E0A1',
              color: '#000',
              textDecoration: 'none',
            }}
          >
            <svg viewBox="0 0 24 24" width="44" height="44" fill="currentColor" aria-hidden="true"><path d="M12 7.5c-1.62 0-3.04.86-3.83 2.14A4.49 4.49 0 0 0 4.5 8.5C2.57 8.5 1 10.07 1 12s1.57 3.5 3.5 3.5c1.06 0 2.01-.47 2.65-1.21A4.99 4.99 0 0 0 12 17.5a4.99 4.99 0 0 0 4.85-3.21A3.49 3.49 0 0 0 19.5 15.5c1.93 0 3.5-1.57 3.5-3.5s-1.57-3.5-3.5-3.5c-1.42 0-2.64.84-3.2 2.05A5.1 5.1 0 0 0 12 7.5Zm-7.5 6.6A2.1 2.1 0 1 1 4.5 8.9a2.1 2.1 0 0 1 0 5.2Zm7.5 1.7a3.8 3.8 0 1 1 0-7.6 3.8 3.8 0 0 1 0 7.6Zm7.5-1.7a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM12 9.6a2.4 2.4 0 1 0 0 4.8 2.4 2.4 0 0 0 0-4.8Z"/></svg>
          </a>
        </div>
      </div>

      <p className="max-w-6xl mx-auto px-5 md:px-8 mt-10 text-[11px] text-sand/35">
        © {new Date().getFullYear()} Atlas Drive · Marrakech, Morocco
      </p>
    </footer>
  )
}
