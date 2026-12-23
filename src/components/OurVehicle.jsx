import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { t } from '../data/translations.js'
import { useLanguage } from '../context/LanguageContext.jsx'
import { trackEvent } from '../lib/analytics.js'

const icons = {
  ac: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5"><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" /></svg>,
  passengers: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5"><circle cx="9" cy="8" r="3" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" /><circle cx="17" cy="9" r="2.2" /><path d="M17 14.5c2.5 0 4 1.8 4 4" /></svg>,
  luggage: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5"><rect x="5" y="7" width="14" height="13" rx="2" /><path d="M9 7V4h6v3M9 11v5M15 11v5" /></svg>,
  water: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5"><path d="M12 3s6 7 6 11a6 6 0 1 1-12 0c0-4 6-11 6-11z" /></svg>,
  wifi: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5"><path d="M2.5 9.5C8 4.5 16 4.5 21.5 9.5M5.5 13c4-3.5 9-3.5 13 0M8.5 16.5c2-1.7 5-1.7 7 0" /><circle cx="12" cy="19.5" r="1.2" fill="currentColor" stroke="none" /></svg>,
  driver: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5"><circle cx="12" cy="7.5" r="3.5" /><path d="M4.5 20.5c0-4.1 3.4-7 7.5-7s7.5 2.9 7.5 7" /></svg>,
  clean: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5"><path d="M5 21h14M7 21l1-7h8l1 7M9 10l1.5-6h3L15 10M12 14v3" /></svg>,
  seat: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5"><circle cx="12" cy="6" r="2.5" /><path d="M8 21v-4.5L6 13l3-2.5 3 2 3.5.5M12 15.5V21" /></svg>,
}

const featureKeys = ['ac', 'passengers', 'luggage', 'water', 'wifi', 'driver', 'clean', 'seat']
const slides = ['/images/car-outside.jpg', '/images/car-inside.jpg']

export default function OurVehicle() {
  const { lang } = useLanguage()
  const v = t.ourVehicle[lang]
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const pauseTimer = useRef(null)
  const touchStart = useRef(null)
  const reducedMotion = useRef(false)

  useEffect(() => {
    reducedMotion.current = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false
  }, [])

  useEffect(() => {
    if (paused || reducedMotion.current) return undefined
    const timer = setInterval(() => {
      setActive((current) => (current + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [paused])

  const pauseThenResume = () => {
    setPaused(true)
    clearTimeout(pauseTimer.current)
    pauseTimer.current = setTimeout(() => setPaused(false), 10000)
  }

  useEffect(() => () => clearTimeout(pauseTimer.current), [])

  const goTo = (index) => { setActive((index + slides.length) % slides.length); pauseThenResume() }

  const onTouchStart = (event) => { touchStart.current = event.touches[0].clientX }
  const onTouchEnd = (event) => {
    if (touchStart.current === null) return
    const delta = event.changedTouches[0].clientX - touchStart.current
    if (Math.abs(delta) > 40) goTo(active + (delta < 0 ? 1 : -1))
    touchStart.current = null
  }

  return (
    <section id="vehicle" className="relative bg-ink text-sand py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 z-10 bg-black/60 pointer-events-none" />
      <div className="relative z-20 max-w-6xl mx-auto px-5 md:px-8">
        <div className="reveal text-center mb-14">
          <p className="font-mark text-gold text-[11px] tracking-widest2 uppercase mb-4">Atlas Drive</p>
          <h2 className="font-display text-4xl md:text-5xl text-sand mb-4">{v.title}</h2>
          <p className="font-body text-sand/60 max-w-lg mx-auto">{v.subtitle}</p>
        </div>

        <div className="reveal grid lg:grid-cols-2 gap-8 items-center">
          <div
            className="relative rounded-lg overflow-hidden border border-gold/25"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            {slides.map((src, i) => (
              <img
                key={src}
                src={src}
                alt={i === 0 ? 'Atlas Drive vehicle exterior' : 'Atlas Drive vehicle interior'}
                loading="lazy"
                className={`w-full h-64 md:h-80 object-cover object-center transition-opacity duration-700 ${active === i ? 'opacity-100 relative' : 'opacity-0 absolute inset-0'}`}
              />
            ))}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
              {slides.map((_, i) => (
                <button key={i} aria-label={`Slide ${i + 1}`} onClick={() => goTo(i)} className={`w-2.5 h-2.5 rounded-full transition-colors ${active === i ? 'bg-gold' : 'bg-sand/40 hover:bg-sand/70'}`} />
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-2xl text-gold mb-6">{v.comfort}</h3>
            <ul className="grid sm:grid-cols-2 gap-4">
              {featureKeys.map((key) => (
                <li key={key} className="flex items-start gap-3 text-sm text-sand/80">
                  <span className="text-gold shrink-0 mt-0.5">{icons[key]}</span>
                  {v.features[key]}
                </li>
              ))}
            </ul>
            <Link
              to="/contact#book"
              onClick={() => trackEvent('vehicle_book_click')}
              className="inline-block mt-8 px-8 py-3.5 bg-gold text-ink font-semibold rounded-full hover:bg-gold-light transition-colors"
            >
              {v.book}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
