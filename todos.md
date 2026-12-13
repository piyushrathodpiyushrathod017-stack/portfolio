# TODOs

## Done

- [x] Scaffolded React + Vite + TypeScript project (the workspace was empty).
- [x] Set up Tailwind CSS v4 with centralised corporate design tokens.
- [x] Added Manrope / Inter / JetBrains Mono fonts with fallbacks.
- [x] Built all sections: navigation, hero, about, skills, projects, experience, contact, footer.
- [x] Curated real skills from the WebGrow24 technologies catalogue and the public profiles.
- [x] Added "Working at WebGrow24" to the status and experience timeline, as confirmed by Piyush. No other company name is written anywhere on the site.
- [x] Used only publicly documented roles, products and descriptions — no invented history or metrics.
- [x] Added reusable components and separate data files.
- [x] Added form validation with a documented `mailto:` fallback (no fake success state).
- [x] Added SEO / Open Graph metadata, favicon, robots.txt, sitemap.xml and Cloudflare `_headers`.
- [x] Respected `prefers-reduced-motion`, keyboard focus and semantic headings.

## Needs real details from Piyush

- [ ] Set `personal.email` in `src/data/personal.ts` (contact form is disabled until then).
- [ ] Add a resume URL (`personal.resumeUrl`) or drop in a PDF under `public/`.
- [ ] Add the real GitHub URL (`personal.social`).
- [ ] Replace the sample education and certification entries in `src/data/experience.ts`.
- [ ] Add real employment start dates if you want them shown (currently just "Present").
- [ ] Confirm the location ("India") and the availability label in `src/data/personal.ts`.
- [ ] Add real project links where public (HostNode24 / FinTax24) and screenshots if available.

## Before going live

- [ ] Replace `https://example.com/` in `index.html`, `public/robots.txt` and `public/sitemap.xml`.
- [ ] Replace `public/og-image.svg` with a 1200×630 PNG for broad social share support.
- [ ] Run `npm run build` again after any content change.
