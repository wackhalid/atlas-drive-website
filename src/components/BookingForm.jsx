import { useMemo, useState } from 'react'
import { vehicles, vehicleForPassengers } from '../data/vehicles.js'
import { useLanguage } from '../context/LanguageContext.jsx'
import { useCurrency } from '../context/CurrencyContext.jsx'
import CurrencySelector from './CurrencySelector.jsx'
import { t } from '../data/translations.js'
import { buildBookingWhatsAppLink } from '../lib/whatsapp.js'
import { trackEvent } from '../lib/analytics.js'
import ItineraryMap from './ItineraryMap.jsx'

const AIRPORT_KEYWORDS = ['marrakech airport', 'rak', 'marrakech menara', 'menara', 'aeroport marrakech', 'aéroport marrakech', 'airport marrakech']

const initial = { name: '', pickup: '', destination: '', date: '', time: '', passengers: '1', luggage: '', vehicle: 'suv', phone: '', notes: '', flight: '' }
export default function BookingForm({ route }) {
  const [form, setForm] = useState({ ...initial, destination: route?.destination || '' })
  const [babySeat, setBabySeat] = useState(false)
  const [sent, setSent] = useState(false)
  const { lang } = useLanguage()
  const { currency, formatPrice } = useCurrency()
  const ui = t.ui[lang]
  const minDate = useMemo(() => new Date().toISOString().slice(0, 10), [])
  const update = (event) => { const { name, value } = event.target; setForm((current) => ({ ...current, [name]: value, ...(name === 'passengers' ? { vehicle: vehicleForPassengers(value) } : {}) })) }
  const showFlight = (() => {
    if (route) return /airport|\brak\b/i.test(`${route.origin} ${route.destination}`)
    const text = `${form.pickup} ${form.destination}`.toLowerCase()
    return AIRPORT_KEYWORDS.some((keyword) => text.includes(keyword))
  })()
  const routeLabel = route ? `${route.origin} → ${route.destination}` : `${form.pickup} → ${form.destination}`
  const selectedPrice = route?.prices?.[form.vehicle]
  const whatsapp = buildBookingWhatsAppLink({ locale: lang, price: selectedPrice, currency, babySeat, ...form })
  async function submit(event) { event.preventDefault(); const body = new URLSearchParams({ 'form-name': 'booking', ...form, babySeat: babySeat ? 'yes' : 'no', route: routeLabel }); try { await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body }); } catch { /* WhatsApp remains the reliable booking path. */ } trackEvent('booking_form_submit', { route: route?.slug || 'contact' }); window.open(whatsapp, '_blank', 'noopener,noreferrer'); setSent(true) }
  const input = 'w-full rounded border border-ink/15 bg-white/40 px-4 py-3 text-sm text-ink placeholder:text-ink/40'
  const fromCity = route?.origin || form.pickup
  const toCity = route?.destination || form.destination
  return <div id="book" className="relative overflow-hidden rounded-lg p-6 md:p-8"><img src="/images/car-outside.jpg" alt="" aria-hidden="true" className="route-hero-slide route-hero-slide-1" /><img src="/images/car-inside.jpg" alt="" aria-hidden="true" className="route-hero-slide route-hero-slide-2" /><div className="absolute inset-0 bg-black/60" aria-hidden="true" /><div className="relative z-10"><h3 className="font-display text-3xl text-white mb-2">{ui.formTitle}</h3><p className="text-sm text-white/80 mb-7">{ui.formSubtitle}</p>{sent && <div className="mb-6 border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-white">{ui.formThanks}</div>}<ItineraryMap from={fromCity} to={toCity} dark /><form name="booking" method="post" data-netlify="true" onSubmit={submit} className="booking-form grid md:grid-cols-2 gap-4"><input type="hidden" name="form-name" value="booking" /><label className="text-sm text-white/90">{ui.fName}<input className={input} name="name" value={form.name} onChange={update} /></label><label className="text-sm text-white/90">{ui.fPhone}<input className={input} name="phone" value={form.phone} onChange={update} required placeholder="+212 ..." /></label><label className="text-sm text-white/90">{ui.fPickup}<input className={input} name="pickup" value={form.pickup} onChange={update} required /></label><label className="text-sm text-white/90">{ui.fDestination}<input className={input} name="destination" value={form.destination} onChange={update} required /></label><label className="text-sm text-white/90">{ui.fDate}<input className={input} type="date" min={minDate} name="date" value={form.date} onChange={update} required /></label><label className="text-sm text-white/90">{ui.fTime}<input className={input} type="time" name="time" value={form.time} onChange={update} /></label><label className="text-sm text-white/90">{ui.fPassengers}<input className={input} type="number" min="1" max="17" name="passengers" value={form.passengers} onChange={update} required /></label><label className="text-sm text-white/90">{ui.fLuggage}<input className={input} name="luggage" value={form.luggage} onChange={update} placeholder={ui.fBags} /></label><label className="text-sm text-white/90">{ui.fVehicle}<select className={input} name="vehicle" value={form.vehicle} onChange={update}>{Object.entries(vehicles).map(([key, vehicle]) => <option key={key} value={key}>{vehicle.name} ({vehicle.passengers})</option>)}</select>{selectedPrice && <span className="block mt-2 font-display text-lg text-gold">{ui.fPrice}: {selectedPrice} MAD</span>}{selectedPrice && currency !== 'MAD' && <span className="block text-sm text-white/70">{convert(selectedPrice)}</span>}<span className="block mt-3"><CurrencySelector dark /></span></label>{showFlight && <label className="text-sm text-white/90">{ui.fFlight}<input className={input} name="flight" value={form.flight} onChange={update} placeholder={ui.fFlightPh} /></label>}<label className="flex items-center gap-3 text-sm text-white/90 self-end"><input type="checkbox" name="babySeat" checked={babySeat} onChange={(event) => setBabySeat(event.target.checked)} className="w-5 h-5 accent-[#C6A15B]" />{ui.fBaby}</label><label className="text-sm text-white/90 md:col-span-2">{ui.fNotes}<textarea className={input} rows="3" name="notes" value={form.notes} onChange={update} /></label><div className="md:col-span-2 flex flex-col sm:flex-row gap-3"><button type="submit" className="px-6 py-3 rounded-full bg-gold text-ink font-semibold">{ui.fSubmit}</button><a href={whatsapp} target="_blank" rel="noreferrer" onClick={() => trackEvent('whatsapp_click',{ location:'booking_form', route: route?.slug })} className="px-6 py-3 rounded-full border border-white/60 text-white font-semibold text-center">{ui.fWhatsApp}</a></div></form></div></div>
}
