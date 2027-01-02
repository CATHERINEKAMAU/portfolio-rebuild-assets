# Catherine Kamau: portfolio

React, TypeScript, Vite and Framer Motion. Static output, made for GitHub Pages.

## Run it

```bash
npm install
npm run dev
```

`npm run build` type-checks and writes the site to `dist/`. `npm run preview` serves that build.

## Where things are

| Path | What it holds |
| --- | --- |
| `src/content/site.ts` | Contact details, roles, process, tools |
| `src/content/media.ts` | Titles and descriptions for every image |
| `src/content/solform.ts` | Solform palette, pillars, calendar, captions |
| `src/sections/` | Homepage sections |
| `src/pages/` | The three case studies and the floating gallery |
| `src/components/` | Navigation, ID card, lightbox, phone carousel, motifs |
| `src/assets/portrait/` | Drop the portrait photograph here |
| `public/media/` | Web-ready images, generated from the original folders |
| `maestroville/`, `court-crystals/`, `solform/`, `graphic-media/`, `certifications/`, `cv/` | Original artwork, never modified |

See `ASSETS.md` for the full inventory and what is missing.

## Common changes

- **Portrait:** add `portrait.jpg` to `src/assets/portrait/`.
- **Instagram:** set `contact.instagram` in `src/content/site.ts`.
- **New artwork:** add the original to its folder, list it in `scripts/build-media.mjs`, run `npm run media`, then describe it in `src/content/media.ts`.

## Deploy to GitHub Pages

1. In the repository, open Settings, then Pages, and set Source to **GitHub Actions** (once only).
2. Merge to `main`. `.github/workflows/deploy.yml` builds and publishes.

Asset paths are relative and pages use plain hash links (`#solform`), so no base path needs setting and refreshing any page works.
