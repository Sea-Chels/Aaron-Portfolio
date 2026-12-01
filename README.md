# Spud MD Portfolio

A React portfolio showing Spud MD's walls, illustrations and canvases, plus his story and contact links.

Live at **https://sea-chels.github.io/Aaron-Portfolio/** (until `www.spudmd.com` is renewed).

## Commands

| Command | What it does |
| --- | --- |
| `npm i` | Install dependencies |
| `npm run dev` | Dev server on **http://localhost:4517/Aaron-Portfolio/** (port is pinned; fails if taken) |
| `npm test` | Run the test suite once (Vitest) |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve `dist/` on port 4517 |
| `npm run deploy` | Test, build, and publish `dist/` to the `gh-pages` branch |

## Where things live

- `src/works.js` — every gallery (slug, title, cover, artwork + alt text). Add a gallery or a piece here; routes and the Works menu follow.
- `src/site.js` — name, email and social links.
- `src/covers.js` — background images and which overlay tint each uses.
- `src/styles/tokens.css` — colors, fonts, sizes and overlay recipes. `mobile.css` holds every small-screen override.
- `src/media/` — optimized WebP/JPEG images.

## Moving back to www.spudmd.com

1. Set `BASE` to `'/'` in `vite.config.js`.
2. Add `public/CNAME` containing `www.spudmd.com`.
3. Point the domain's DNS at GitHub Pages and set the custom domain in the repo's Pages settings.
4. `npm run deploy`.

## Updating the website

Commit your changes to `main` and push, then run `npm run deploy` to publish them to the hosted site.

## Usage

All artwork in this repository belongs to the artist. Any use of the artwork, commercial or otherwise, is prohibited.
