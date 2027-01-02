# Architecture

`thomaspowell.dev` is a hand-authored static site. There is no framework runtime, client router, hydration payload, or 3D scene.

## Runtime model

- `index.html` is the source of truth and remains readable without JavaScript.
- `assets/ink.css` contains the druid-green design system and self-hosted font faces.
- `assets/site.js` is a small vanilla island runtime. Elements marked with `data-isl` hydrate lazily through `IntersectionObserver`; each island owns a tiny controller.
- `public/` contains static SEO and download files: `resume.pdf`, `llms.txt`, `sitemap.xml`, `robots.txt`, `humans.txt`, `og.png`, headers, and icons.

## Build and verification

```sh
npm run build             # copy index.html, assets/, and public/ into dist/
npm run verify            # build plus static output checks
npm run test.interactions # browser-island checks against a running preview server
npm run deploy            # verify and deploy dist/ through Wrangler
```

The build is intentionally boring: copying files is the deployment artifact pipeline. This preserves the Blood-inspired tiny-footprint architecture and keeps the site easy to inspect, cache, and serve from Cloudflare Pages.

## Legacy material

The abandoned Qwik/Three.js “Digital Monolith” experiment is preserved only as historical documentation in `docs/legacy-monolith/`. It is not part of the current runtime or deployment path.
