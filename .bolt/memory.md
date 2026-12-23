# Project memory

## Product intent & audience

- Morocco private transfer / transportation booking site ("Atlas Drive Morocco", atlasdrivemorocco.com; Vite + React, pre-rendered with vite-react-sgg-style SSG).
- Routes between Moroccan cities (e.g. Marrakech → Essaouira); visitors book transfers and multi-day services via booking forms and WhatsApp CTAs.
- Multilingual audience: English, French, Spanish, German.

## Brand personality & voice

- Professional travel/transfer brand; gold accent for key visual markers; prices shown in MAD as the base currency.

## Visual design & UX direction

- Itinerary map: standard OpenStreetMap tiles with attribution; CARTO layer removed (watermark + plain look) — do not reintroduce.
- Route line: thin (~3px) red (#E53935) road-following line via public OSRM; straight-line fallback on failure (distance/time hidden then).
- Markers: small clean circles (red/gold, white border) with small city-name labels; Leaflet default icons avoided.
- Map opens fitting whole route with padding plus a max-zoom-out floor; user zoom/pan enabled. Distance + travel time bar under map in selected language.
- Maps lazy-load on scroll into view; anything browser-dependent must render client-only (SSG build must not touch window/localStorage directly).
- Currency selector (MAD/EUR/USD) placed visibly next to prices on homepage pricing table, routes list, every route page, and booking form; converted price shown as "≈ 45 EUR" under the MAD base price.

## Decisions, constraints & rationale

- Language persisted in localStorage (try/catch), read client-side after load (SSG-safe); fallback English or browser language; header switcher on every page. Full-site i18n, no hardcoded English.
- Currency: rates centralized in a single settings file (EUR 0.092, USD 0.100) for easy editing; choice persisted in localStorage (try/catch), read client-side; all price components consume currency context and re-render on change; chosen currency added to WhatsApp message. Fixed rates by design (live API possible later).
- Booking form: optional "Flight number" field appears only when pickup/destination involves Marrakech Airport (RAK) — automatic on airport routes, and on contact form when user types "airport"/"RAK" (placeholder AB1234). Optional "Baby seat needed" checkbox alongside. Both translated EN/FR/ES/DE; WhatsApp message includes "✈️ Flight: [number]" and "👶 Baby seat: requested" only when filled, empty lines skipped.
- City coordinates centralized in one file covering all route cities (Marrakech, Marrakech Airport RAK, Essaouira, Agadir, El Jadida, Rabat, Casablanca, Ouarzazate, Merzouga, Fes, Chefchaouen, Tangier, etc.).
- Prices stored in MAD throughout; conversions are display-only.
- SEO: sitemap generated at build time (~28 pages, full https://atlasdrivemorocco.com URLs); robots.txt allows all + points to sitemap; `_redirects` uses `/* /404.html 404` which does not intercept /sitemap.xml or /robots.txt; dist/sitemap.xml and dist/robots.txt confirmed after build.
- No API keys: OSRM public service + OSM tiles only.
- WhatsApp message builder accepts currency, flight, and babySeat parameters; forms must actually pass them.

## Open questions & assumptions

- Currency switch styling/placement not yet visually verified across all pages and on mobile.
- Assumed all route cities exist in the coordinates file; new destinations require adding coordinates there.
- OSRM availability is external — straight-line fallback with hidden stats is the accepted degraded state.
- New form fields and currency persistence should be re-verified on a fresh session (localStorage restore path).