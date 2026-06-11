# Nikhil Verma Academic Portfolio

Production-ready academic portfolio for GitHub Pages, built with React, Vite, TypeScript, Tailwind CSS, React Router `HashRouter`, Framer Motion, Lucide React, and Recharts.

The site is structured for an academic researcher working in hydrogen combustion, trapped vortex combustors, lean and rich blowout, optical diagnostics, CFD/LES, propulsion, and solid rocket motor modelling.

## Features

- Fully static React + Vite project
- GitHub Pages compatible routing through `HashRouter`
- Data-driven content in `src/data`
- Research pages, publications, projects, facilities, code/data, teaching, blog, gallery, CV, and contact routes
- Searchable and filterable publications, projects, and blog notes
- Recharts visualizations for flame speed, stability maps, Damkohler trends, and pressure spectra
- Framer Motion scroll and hover animations with reduced-motion support
- Accessible navigation, forms, semantic headings, focus states, and responsive layouts
- SEO metadata, Open Graph tags, and JSON-LD Person schema
- GitHub Actions workflow for deployment

## Local Development

```bash
npm install
npm run dev
```

Vite will print a local development URL, usually `http://localhost:5173`.

## Build

```bash
npm run build
npm run preview
```

The production build is emitted to `dist/`.

## Lint / Type Check

```bash
npm run lint
```

This runs TypeScript in no-emit mode.

## Deploy to GitHub Pages

Recommended deployment is through the included GitHub Actions workflow:

1. Push the repository to GitHub.
2. In repository settings, enable GitHub Pages with the source set to GitHub Actions.
3. Push to the `main` branch or run the workflow manually from the Actions tab.

The workflow runs:

```bash
npm ci
npm run build
```

Then it uploads `dist/` to GitHub Pages.

Manual deployment is also available:

```bash
npm run deploy
```

## Editing Content

Most site content is stored in typed data files:

- `src/data/profile.ts`
- `src/data/researchThemes.ts`
- `src/data/projects.ts`
- `src/data/publications.ts`
- `src/data/skills.ts`
- `src/data/blogPosts.ts`
- `src/data/gallery.ts`
- `src/data/timeline.ts`
- `src/data/experiments.ts`
- `src/data/teaching.ts`
- `src/data/repositories.ts`
- `src/data/chartData.ts`

Replace placeholder links, publication metadata, CV file, and gallery placeholders as real research outputs become available.

## CV Asset

The current downloadable CV file is a text placeholder at:

```text
public/Nikhil_Verma_CV.txt
```

Replace it with a final PDF and update the download links if desired.
# .github.io
