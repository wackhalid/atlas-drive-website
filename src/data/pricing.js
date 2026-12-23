import { getPublishedRoutes, getStartingPrice } from './routes.js'
export const bookingPlatformUrl = '/contact#book'
const routeLabels = [['marrakech-to-essaouira','Marrakech ↔ Essaouira'],['marrakech-airport-to-marrakech','Marrakech Airport ↔ Medina'],['marrakech-to-casablanca-airport','Marrakech ↔ Casablanca Airport'],['marrakech-to-agadir','Marrakech ↔ Agadir'],['marrakech-to-rabat','Marrakech ↔ Rabat'],['marrakech-to-taghazout','Marrakech ↔ Taghazout'],['marrakech-to-el-jadida','Marrakech ↔ El Jadida'],['marrakech-to-imlil','Marrakech ↔ Imlil'],['marrakech-to-fes','Marrakech ↔ Fès'],['essaouira-to-agadir','Essaouira ↔ Agadir'],['marrakech-to-casablanca','Marrakech ↔ Casablanca']]
export const directTrips = routeLabels.map(([slug, route]) => ({ slug, route, price: `${getStartingPrice(getPublishedRoutes().find((item) => item.slug === slug))} MAD` }))
export const directTripPrices = Object.fromEntries(directTrips.map((row) => [row.slug, getStartingPrice(getPublishedRoutes().find((item) => item.slug === row.slug))]))
export const dayVehiclePrices = { SUV: 1500, Van: 1900, 'Big Van': 2400 }
export const dayVehicles = [{ name: 'SUV', capacity: 4, price: '1500 dh' }, { name: 'Van', capacity: 7, price: '1900 dh' }, { name: 'Big Van', capacity: 17, price: '2400 dh' }]
