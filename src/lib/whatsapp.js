import { business } from '../data/business.js'
import { vehicles } from '../data/vehicles.js'
import { formatPrice } from '../data/currency.js'

export function buildWhatsAppLink({ route = '', vehicle = '', name = '', pickup = '', destination = '', date = '', time = '', passengers = '', luggage = '', notes = '' } = {}) {
  const vehicleData = vehicles[vehicle]
  const lines = [
    'Hello Atlas Drive,',
    '',
    'I would like to book a private transfer.',
    '',
    `Route: ${route}`,
    `Vehicle: ${vehicleData ? `${vehicleData.name} (${vehicleData.passengers})` : vehicle}`,
    `Date: ${date}`,
    `Time: ${time}`,
    `Passengers: ${passengers}`,
    `Luggage: ${luggage}`,
    `Pickup location: ${pickup}`,
    `Name: ${name}`,
    notes ? `Notes: ${notes}` : '',
    '',
    'Please confirm availability and price.',
  ].filter((line) => line !== '').join('\n')
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(lines)}`
}

const bookingLabels = {
  en: { from: 'From', to: 'To', date: 'Date', time: 'Time', passengers: 'Passengers', luggage: 'Luggage', vehicle: 'Vehicle', price: 'Price', phone: 'Phone', name: 'Name', notes: 'Notes', flight: 'Flight number', babySeat: 'Baby seat', requested: 'requested' },
  fr: { from: 'De', to: 'À', date: 'Date', time: 'Heure', passengers: 'Passagers', luggage: 'Bagages', vehicle: 'Véhicule', price: 'Prix', phone: 'Téléphone', name: 'Nom', notes: 'Notes', flight: 'Numéro de vol', babySeat: 'Siège bébé', requested: 'demandé' },
  es: { from: 'Desde', to: 'Hasta', date: 'Fecha', time: 'Hora', passengers: 'Pasajeros', luggage: 'Equipaje', vehicle: 'Vehículo', price: 'Precio', phone: 'Teléfono', name: 'Nombre', notes: 'Notas', flight: 'Número de vuelo', babySeat: 'Silla para bebé', requested: 'solicitada' },
  de: { from: 'Von', to: 'Nach', date: 'Datum', time: 'Uhrzeit', passengers: 'Passagiere', luggage: 'Gepäck', vehicle: 'Fahrzeug', price: 'Preis', phone: 'Telefon', name: 'Name', notes: 'Notizen', flight: 'Flugnummer', babySeat: 'Babysitz', requested: 'angefragt' },
}

export function buildBookingWhatsAppLink({ locale = 'en', vehicle = '', name = '', pickup = '', destination = '', date = '', time = '', passengers = '', luggage = '', price = '', phone = '', notes = '', flight = '', babySeat = false, currency = 'MAD' } = {}) {
  const labels = bookingLabels[locale] || bookingLabels.en
  const vehicleData = vehicles[vehicle]
  const lines = ['*🚗 New Booking – Atlas Drive*']
  const addLine = (emoji, label, value) => {
    if (value !== undefined && value !== null && String(value).trim() !== '') lines.push(`${emoji} ${label}: ${value}`)
  }
  addLine('📍', labels.from, pickup)
  addLine('🏁', labels.to, destination)
  addLine('📅', labels.date, date)
  addLine('⏰', labels.time, time)
  addLine('👥', labels.passengers, passengers)
  addLine('🧳', labels.luggage, luggage)
  addLine('🚙', labels.vehicle, vehicleData ? `${vehicleData.name} (${vehicleData.passengers})` : vehicle)
  addLine('💰', labels.price, price !== '' && price !== null && price !== undefined ? formatPrice(price, currency).whatsapp : '')
  addLine('📞', labels.phone, phone)
  addLine('👤', labels.name, name)
  addLine('✈️', labels.flight, flight)
  if (babySeat) lines.push(`👶 ${labels.babySeat}: ${labels.requested}`)
  addLine('📝', labels.notes, notes)
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`
}
