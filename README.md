# MaquiControl-LandingPage

Landing Page for **MaquiControl** by **AndesHeavyTech** — a platform for machinery rental businesses and contractors to centralize availability, reservations, and maintenance.

## Project Structure

- `index.html` — Semantic landing page sections (hero, benefits, user segments, workflow steps, videos, pricing plans, and footer).
- `css/styles.css` — Dark-theme design tokens, responsive layout grid, and pure-CSS machinery illustration.
- `js/main.js` — Client-side language switcher (`EN` / `ES`) updating `[data-i18n]` elements.
- `i18n/en.json` & `i18n/es.json` — Translation dictionaries for English and Spanish.

## Local Preview

Because `js/main.js` fetches translation files from `i18n/`, serve the folder over a local HTTP server (for example `npx serve .` or `python -m http.server`) rather than opening `index.html` via `file://`.
