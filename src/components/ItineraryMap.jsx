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

function cityIcon(L) {
  return L.divIcon({
    className: '',
    iconSize: [14, 14],
    iconAnchor: [7, 7],
    html: '<span style="display:block;width:14px;height:14px;border-radius:50%;background:#E53935;border:3px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.45)"></span>',
  })
}

function cityLabel(L, coords, name) {
  return L.marker(coords, {
    interactive: false,
    icon: L.divIcon({
      className: '',
      iconSize: [0, 0],
      html: `<span style="position:absolute;left:12px;top:-6px;white-space:nowrap;background:rgba(255,255,255,.92);color:#1a1a1a;font:600 11px/1.4 sans-serif;padding:2px 6px;border-radius:4px;box-shadow:0 1px 3px rgba(0,0,0,.3)">${name}</span>`,
    }),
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
    const start = getCityCoords(from)
    const end = getCityCoords(to)

    loadLeaflet().then((L) => {
      if (cancelled || !holderRef.current || !start || !end) return
      map = L.map(holderRef.current, { scrollWheelZoom: false, zoomControl: true })
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(map)

      const bounds = L.latLngBounds([start, end])
      map.fitBounds(bounds, { padding: [30, 30], maxZoom: 10 })

      const drawLine = (coords, dashed) => {
        L.polyline(coords, { color: '#E53935', weight: 3, opacity: 0.9, ...(dashed ? { dashArray: '6 8' } : {}) }).addTo(map)
      }

      drawLine([start, end], true)
      L.marker(start, { icon: cityIcon(L) }).addTo(map)
      L.marker(end, { icon: cityIcon(L) }).addTo(map)
      cityLabel(L, start, from).addTo(map)
      cityLabel(L, end, to).addTo(map)

      fetch(`https://router.project-osrm.org/route/v1/driving/${start[1]},${start[0]};${end[1]},${end[0]}?overview=full&geometries=geojson`)
        .then((response) => {
          if (!response.ok) throw new Error('osrm unavailable')
          return response.json()
        })
        .then((data) => {
          if (cancelled || !map) return
          const route = data?.routes?.[0]
          if (!route?.geometry?.coordinates) { setInfo(null); return }
          drawLine(route.geometry.coordinates.map(([lng, lat]) => [lat, lng]), false)
          setInfo({ km: Math.round(route.distance / 1000), minutes: Math.round(route.duration / 60) })
        })
        .catch(() => { if (!cancelled) setInfo(null) })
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
