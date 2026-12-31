# thomaspowell.dev

Thomas Powell's personal site: a hand-authored static HTML/CSS/JS portfolio inspired by blood-lang.org, re-tuned into a druid-green terminal/editor aesthetic.

## Stack

- Static `index.html` — no framework, no hydration payload, no client router
- `assets/ink.css` — self-contained design system with self-hosted IBM Plex Mono and Anton
- `assets/site.js` — small vanilla islands behind `data-isl` hooks
- `public/` — SEO and static files (`resume.pdf`, `llms.txt`, `sitemap.xml`, `og.png`, headers)
- Cloudflare Pages — plain static output in `dist/`

## Commands

```sh
npm install
npm run dev       # serve the repo root at http://127.0.0.1:5173
npm run verify    # build dist/ and run static checks
npm run preview   # serve dist/ at http://127.0.0.1:4173
npm run test.interactions  # browser-level island tests; requires the preview server
npm run deploy    # verify, then deploy dist/ with Wrangler
```

`index.html` is the source of truth. Keep it readable without JavaScript; `assets/site.js` should only hydrate the interactive demos.

Historical documentation for the abandoned Qwik/Three.js “Digital Monolith” experiment lives in `docs/legacy-monolith/`; it is reference material, not the current architecture.
