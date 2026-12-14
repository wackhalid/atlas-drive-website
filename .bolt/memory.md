# Project memory

## Product intent & audience

- Morocco private transfer / transportation booking site (Vite + React, pre-rendered with vite-react-ssg).
- Routes between Moroccan cities (e.g. Marrakech → Essaouira); visitors book transfers and multi-day services via a booking form and WhatsApp CTAs.
- Multilingual audience: English, French, Spanish, German.

## Brand personality & voice

- Professional travel/transfer brand; gold accent used for key visual markers.

## Visual design & UX direction

- Itinerary map: standard OpenStreetMap tiles (`tile.openstreetmap.org`, attribution "© OpenStreetMap contributors") — full-color map with green land, blue water, roads, and place names. CARTO layer removed (it showed an "API KEY REQUIRED" watermark and plain white look); do not reintroduce CARTO.
- Route line: thin (~3px) red (#E53935) road-following line via public OSRM; straight-line fallback on failure (distance/time hidden then). Not gold, not thick.
- Markers: small clean circles (red or gold with white border) plus small city-name labels. Leaflet default marker icons avoided (broken assets).
- On open, map fits whole route with padding but with a max-zoom-out floor so surrounding towns/villages stay visible; user zoom/pan enabled.
- Distance (km) + travel time bar under map, in the selected language.
- Maps lazy-load on scroll into view; client-only rendering required for anything browser-dependent (SSG build must not touch window/localStorage directly).
- Booking form: free-text From/To fields; map updates as cities are typed (tolerant partial city lookup).

## Decisions, constraints & rationale

- Language: persisted in localStorage (try/catch), read client-side after load (SSG-safe); fallback English or browser language if FR/ES/DE; header switcher shows active language on every page and updates the page immediately.
- Full-site i18n: all pages (routes, services, prices, about, contact, footer, booking form labels, WhatsApp message labels) consume live language context; no hardcoded English.
- City coordinates centralized in a single file covering all route cities (Marrakech, Marrakech Airport RAK, Essaouira, Agadir, El Jadida, Rabat, Casablanca, Ouarzazate, Merzouga, Fes, Chefchaouen, Tangier, and others).
- No API keys used: OSRM public service + OSM tiles only.
- Map restyle (OSM tiles, red route, small labeled markers, fit-bounds with zoom floor) verified passing production build; applied globally so it works for all routes, mobile and desktop.

## Open questions & assumptions

- New map styling not yet visually verified in preview or on mobile; check a route page (e.g., Marrakech → Essaouira).
- Assumed all routes' cities are present in the coordinates file; new destinations require adding coordinates there.
- OSRM availability is external — fallback behavior (straight line, hidden stats) is the accepted degraded state.