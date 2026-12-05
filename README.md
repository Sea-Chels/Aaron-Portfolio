# Spud MD Portfolio

A portfolio for Spud MD, a Seattle street artist and graphic designer, showing his walls, illustrations and canvases, plus his story and contact links.

Live at **https://sea-chels.github.io/Aaron-Portfolio/** (until `www.spudmd.com` is renewed).

Built with React 19, React Router 7 and Ant Design 6 (for the image preview), bundled by Vite 8 and tested with Vitest.

## Getting started

You need Node 22 or 24 (LTS).

```
npm i
npm run dev
```

Then open **http://localhost:4517/Aaron-Portfolio/**. The port is pinned, so the server fails to start if something else already uses it.

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server with live reload on port 4517 |
| `npm test` | Run the test suite once |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the built `dist/` on port 4517 |
| `npm run deploy` | Test, build, and publish `dist/` to the `gh-pages` branch |

## Updating the website

1. Make your changes and check them with `npm run dev`.
2. Commit to `main` and push.
3. Run `npm run deploy`. It runs the tests first and stops if any fail.
4. GitHub Pages takes a minute or two to publish.

## Common edits

**Add artwork to a gallery.** Convert the image to WebP and put it in `src/media/<gallery>/` (`illustrations`, `canvases` or `walls`). Then add a line to that gallery's `art` list in `src/works.js` with the file name (without `.webp`) and alt text describing what's in the piece. The gallery, its preview and its tests pick it up from there; a misspelled file name fails loudly at startup.

**Fill the Walls gallery.** It shows a "come back later" image while its `art` list is empty. Add pieces as above and the image goes away.

**Add a new gallery.** Add an entry to `works` in `src/works.js` (slug, label, title, cover, art). Its route and its link on the Works menu are created from that entry.

**Change contact details.** Email, Instagram and social links live in `src/site.js` and are used everywhere on the site.

**Change a background.** Backgrounds are defined in `src/covers.js`:
- `image`: the picture.
- `overlay`: the tint on top (`shade`, `warm` or `leaf`, defined in `tokens.css`), or `null` for none.
- `fit: 'cover'`: scale the image to fill the screen instead of showing it at native size. Add `focus` (for example `'15% center'`) to keep a point of interest in view on narrow screens.

**Change colors, fonts or timing.** Everything shared lives in `src/styles/tokens.css`. The hover cross-fade uses `--cover-fade` (fade length), `--cover-settle` and `--cover-zoom` (the slight zoom as an image settles). Small-screen overrides all live in `src/styles/mobile.css`.

## Project layout

- `src/works.js` — every gallery and its artwork
- `src/site.js` — name, email and social links
- `src/covers.js` — background images and their tints
- `src/Components/` — pages and shared pieces (`GalleryPage`, `WorksMenu`, `CoverStack`, ...)
- `src/styles/` — `tokens.css` first, then per-area stylesheets, with `mobile.css` loaded last
- `src/media/` — optimized images
- `src/*.test.js(x)` — tests

## Accessibility

Every page has one main heading and a title. Page changes are announced to screen readers. All galleries and menus work by keyboard: Tab to a piece, Enter to open the preview, arrow keys to move between pieces, Escape to close. Hover effects also respond to keyboard focus, and animations are turned off for people who have reduced motion enabled.

## Moving back to www.spudmd.com

1. Set `BASE` to `'/'` in `vite.config.js`.
2. Add `public/CNAME` containing `www.spudmd.com`.
3. Point the domain's DNS at GitHub Pages and set the custom domain in the repo's Pages settings.
4. Run `npm run deploy`.

## Usage

All artwork in this repository belongs to the artist. Any use of the artwork, commercial or otherwise, is prohibited. The site also blanks itself when printed, on purpose.
