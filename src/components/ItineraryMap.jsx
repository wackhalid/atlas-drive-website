import { useEffect, useRef, useState } from 'react'
import { getCityCoords } from '../data/cities.js'
import { t } from '../data/translations.js'
import { useLanguage } from '../context/LanguageContext.jsx'

let leafletPromise = null
function loadLeaflet() {
  if (!leafletPromise) {
    leafletPromise = Promise.all([
      import('leaflet/dist/leaflet.css'),
      import('leaflet'),
    ]).then(([, L]) => L)
  }
  return leafletPromise
}

function goldIcon(L, kind) {
  return L.divIcon({
    className: '',
    iconSize: [18, 18],
    iconAnchor: [9, 9],
    html: `<span style="display:block;width:18px;height:18px;border-radius:50%;background:${kind === 'end' ? '#8a6d2f' : '#C6A15B'};border:3px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.45)"></span>`,
  })
}

export default function ItineraryMap({ from, to, dark = false }) {
  const { lang } = useLanguage()
  const m = t.map[lang]
  const holderRef = useRef(null)
  const [visible, setVisible] = useState(false)
  const [info, setInfo] = useState(null)

  useEffect(() => {
    const node = holderRef.current
    if (!node || visible) return
    if (typeof IntersectionObserver === 'undefined') { setVisible(true); return }
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) { setVisible(true); observer.disconnect() }
    }, { rootMargin: '200px' })
    observer.observe(node)
    return () => observer.disconnect()
  }, [visible])

  useEffect(() => {
    if (!visible) return
    let cancelled = false
    let map = null
    let routeLine = null
    const start = getCityCoords(from)
    const end = getCityCoords(to)

    loadLeaflet().then((L) => {
      if (cancelled || !holderRef.current || !start || !end) return
      map = L.map(holderRef.current, { scrollWheelZoom: false, attributionControl: true })
      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
        maxZoom: 18,
      }).addTo(map)
      L.marker(start, { icon: goldIcon(L, 'start') }).addTo(map)
      L.marker(end, { icon: goldIcon(L, 'end') }).addTo(map)
      const bounds = L.latLngBounds([start, end])
      map.fitBounds(bounds, { padding: [28, 28] })

      const drawStraight = () => {
        if (cancelled || !map) return
        routeLine = L.polyline([start, end], { color: '#C6A15B', weight: 3, dashArray: '6 8', opacity: 0.9 }).addTo(map)
      }

      fetch(`https://router.project-osrm.org/route/v1/driving/${start[1]},${start[0]};${end[1]},${end[0]}?overview=full&geometries=geojson`)
        .then((response) => {
          if (!response.ok) throw new Error('osrm unavailable')
          return response.json()
        })
        .then((data) => {
          if (cancelled || !map) return
          const route = data?.routes?.[0]
          if (!route?.geometry?.coordinates) { drawStraight(); setInfo(null); return }
          const coords = route.geometry.coordinates.map(([lng, lat]) => [lat, lng])
          routeLine = L.polyline(coords, { color: '#C6A15B', weight: 4, opacity: 0.95 }).addTo(map)
          setInfo({ km: Math.round(route.distance / 1000), minutes: Math.round(route.duration / 60) })
        })
        .catch(() => { if (!cancelled) { drawStraight(); setInfo(null) } })
    })

    return () => { cancelled = true; if (map) map.remove() }
  }, [visible, from, to])

  if (!from || !to || !getCityCoords(from) || !getCityCoords(to)) return null

  return (
    <div className={`rounded-lg overflow-hidden border ${dark ? 'border-gold/40 mb-6' : 'border-gold/30'} bg-ink/40`}>
      <div ref={holderRef} className="w-full h-64 md:h-80 bg-ink/30" aria-label={m.title} />
      {info && (
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1 px-4 py-3 text-sm text-sand/85 bg-ink/70">
          <span><span className="text-gold font-display">{info.km}</span> {m.km}</span>
          <span><span className="text-gold font-display">≈ {info.minutes}</span> {m.min}</span>
        </div>
      )}
    </div>
  )
}
