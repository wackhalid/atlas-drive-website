# Project memory

## Product intent & audience

- Morocco private transfer / transportation booking site (Vite + React, pre-rendered with vite-react-ssg).
- Routes between Moroccan cities (e.g. "Multi-Day Transportation Across Morocco", Marrakech → Essaouira); visitors book transfers and multi-day services via a booking form and WhatsApp CTAs.
- Multilingual audience: English, French, Spanish, German.

## Brand personality & voice

- Professional travel/transfer brand; gold accent used for key visual markers (e.g., route markers).

## Visual design & UX direction

- Gold + dark styling; Leaflet map with OpenStreetMap tiles styled to match the site.
- Itinerary map: gold start/end markers, road route via public OSRM, straight-line fallback on failure (distance/time hidden then), distance (km) + travel time under map.
- Maps lazy-load on scroll into view; client-only rendering required for anything browser-dependent (SSG build must not touch window/localStorage directly).
- Booking form: free-text From/To fields; map updates as cities are typed (tolerant partial city lookup).

## Decisions, constraints & rationale

- Language: chosen language persisted in localStorage (try/catch), read client-side after load (SSG-safe); fallback English or browser language if FR/ES/DE; header switcher shows active language on every page and updates the page immediately.
- Full-site i18n: all pages (route, service, prices, about, contact, footer, booking form labels, WhatsApp message labels) consume live language context; no hardcoded English.
- City coordinates centralized in a single file covering all route cities (Marrakech, Marrakech Airport RAK, Essaouira, Agadir, El Jadida, Rabat, Casablanca, Ouarzazate, Merzouga, Fes, Chefchaouen, Tangier, and others).
- Leaflet default marker icons avoided (broken assets); gold markers drawn on canvas instead.
- No API keys used: OSRM public service + OSM tiles.
- Production build verified passing after both changes.

## Open questions & assumptions

- Map rendering not visually verified in preview; needs a check on a route page (e.g., Marrakech → Essaouira) and mobile viewport.
- Assumed all routes' cities are present in the coordinates file; new destinations require adding coordinates there.
- OSRM availability is external — fallback behavior (straight line, hidden stats) is the accepted degraded state.