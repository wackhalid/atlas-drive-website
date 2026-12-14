// Coordinates for every city used across Atlas Drive routes and services.
export const cityCoords = {
  'Marrakech': [31.6295, -7.9811],
  'Marrakech Airport (RAK)': [31.6069, -8.0363],
  'Mohammed V Airport (CMN)': [33.3675, -7.5899],
  'Essaouira': [31.5085, -9.7595],
  'Agadir': [30.4278, -9.5981],
  'Taghazout': [30.5428, -9.7106],
  'El Jadida': [33.2316, -8.5007],
  'Rabat': [34.0209, -6.8416],
  'Casablanca': [33.5731, -7.5898],
  'Ouarzazate': [30.9335, -6.937],
  'Imlil': [31.1361, -7.9192],
  'Merzouga': [31.0994, -4.0125],
  'Fes': [34.0331, -5.0003],
  'Chefchaouen': [35.1688, -5.2636],
  'Meknes': [33.8935, -5.5473],
  'Tangier': [35.7595, -5.834],
  'Dades Gorge': [31.3947, -6.0056],
  'Todra Gorge': [31.4167, -5.6667],
  'Aït Benhaddou': [31.0472, -7.1319],
  'Volubilis': [34.0736, -5.5547],
}

export function getCityCoords(name) {
  if (!name) return null
  const key = name.trim()
  if (cityCoords[key]) return cityCoords[key]
  const lower = key.toLowerCase()
  const found = Object.keys(cityCoords).find((k) => k.toLowerCase() === lower)
    || Object.keys(cityCoords).find((k) => lower.length >= 4 && (k.toLowerCase().includes(lower) || lower.includes(k.toLowerCase())))
  return found ? cityCoords[found] : null
}
