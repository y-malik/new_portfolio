# Yasir Malik — Portfolio (no-contact edition)

Personal portfolio built with React + Vite + Tailwind CSS, deployed to GitHub Pages at
**https://y-malik.github.io/new_portfolio**.

This is a variant of the main portfolio with the Contact section and all personal
contact details (email, phone, WhatsApp, LinkedIn, Upwork links) removed.

## Local development

```bash
npm install
npm run dev
```

This opens the site at `http://localhost:5173/new_portfolio/`. `npm run dev` automatically
re-processes images first (see below), so screenshots always reflect the current raw
source folders.

## How content is organized

All site copy lives in plain JS files under `src/data/` — edit these, no component code
needs to change for text updates:

| File | Controls |
|---|---|
| `src/data/profile.js` | Name, tagline, résumé path, skills, stats, education |
| `src/data/experience.js` | Work history timeline |
| `src/data/projects.js` | Power BI & web scraping project case studies |
| `src/data/certificates.js` | Technical + soft-skill certificate cards |
| `src/data/feedback.js` | Upwork client feedback cards |
| `src/data/conferences.js` | Conference/leadership write-ups |

To fill in the YouTube intro video, edit the `youtube` field in `src/data/profile.js` —
it's optional and hidden automatically when blank.

## Images: how the pipeline works

Raw, full-resolution source images are **never committed to git** — they stay in the
top-level folders (`Power BI/`, `Web Scraping/`, `Certificates/`, etc.) which are listed
in `.gitignore`. This matters because GitHub Pages requires a public repo: if the raw
originals were committed, anyone could browse the repo history and download clean,
unwatermarked copies.

Instead, `scripts/process-images.mjs` reads the raw folders and writes resized (and,
for project screenshots, watermarked) copies into `public/images/` — and **that**
directory is what gets committed and deployed.

To add or replace an image:

1. Drop the new file into the relevant raw folder (e.g. a new dashboard screenshot
   into `Power BI/<Project Name>/`).
2. Add an entry for it in the manifest near the top of `scripts/process-images.mjs`
   (folder name, slug, filenames).
3. Reference it from the matching file in `src/data/` (bump `imageCount`, or add a new
   project/certificate entry).
4. Run `npm run process-images` (or just `npm run dev`, which runs it automatically).

Run it manually any time with:

```bash
npm run process-images
```

Project screenshots (Power BI + web scraping) get a tiled, low-opacity diagonal
watermark baked into the pixels at build time, plus right-click/drag-to-save
disabled in the UI. Certificates and conference photos get the right-click/drag
protection only (no watermark). Upwork feedback screenshots are left completely
unprotected, per client preference.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the site and
publishes `dist/` to GitHub Pages automatically. No manual deploy step needed.

One-time setup on GitHub (only needed once, already done if the site is live):
**Settings → Pages → Source → GitHub Actions**.

## Tech stack

React 18, Vite, Tailwind CSS, Framer Motion, sharp (build-time image processing).
