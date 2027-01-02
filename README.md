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
| `src/content/solform.ts`, `article.ts` | Solform strategy text; the edited property article |
| `src/sections/` | The page, top to bottom: Hero, Work, Showcase, Profile, Contact; Article opens over it at `#article` |
| `public/docs/` | Files visitors can download: CV, certificates, article PDF |
| `src/components/` | Navigation, lightbox, polaroid slideshow, small shared pieces |
| `src/styles.css` | All styles |
| `src/assets/portrait/` | Portrait, cropped from the poster in `introduction/` |
| `public/media/` | Web-ready images, generated from the original folders |
| `introduction/`, `maestroville/`, `court-crystals/`, `solform/`, `graphic-media/`, `certifications/`, `cv/` | Original artwork, never modified |

See `ASSETS.md` for the full inventory and what is missing.

## Common changes

- **Portrait:** replace `src/assets/portrait/portrait.webp`.
- **Court Crystals Instagram:** set `courtInstagram` in `src/content/site.ts`. The middle phone then links to it.
- **Personal Instagram:** set `contact.instagram` in `src/content/site.ts`.
- **Contact form:** it opens the visitor's email app. To send straight from the page, create a form at a service such as Formspree and set `formEndpoint` in `src/content/site.ts`.
- **CV:** replace the PDF in `cv/`, render `public/media/cv-page.webp` from it (command in `scripts/build-media.mjs`), run `npm run media`.
- **Certificates:** add `id` and `file` to an entry in `certificates` in `src/content/site.ts` to give it View and Download links.
- **Article:** edit `src/content/article.ts`, then print the reader to PDF and replace the copy in `public/docs/`.
- **New artwork:** add the original to its folder, list it in `scripts/build-media.mjs`, run `npm run media`, then describe it in `src/content/media.ts`.

## Deploy to GitHub Pages

1. In the repository, open Settings, then Pages, and set Source to **GitHub Actions** (once only).
2. Merge to `main`. `.github/workflows/deploy.yml` builds and publishes.

Asset paths are relative and sections use plain anchors (`#solform`), so no base path needs setting and links to any section work.
