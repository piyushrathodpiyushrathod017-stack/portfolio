# TODOs

## Done

- [x] Scaffolded React + Vite + TypeScript project (the workspace was empty).
- [x] Set up Tailwind CSS v4 with centralised corporate design tokens.
- [x] Added Manrope / Inter / JetBrains Mono fonts with fallbacks.
- [x] Built all sections: navigation, hero, about, skills, projects, websites, experience, contact, footer.
- [x] Curated real skills from the WebGrow24 technologies catalogue and the public profiles.
- [x] Added "Working at WebGrow24" to the status and experience timeline, as confirmed by Piyush. No other company name is written anywhere on the site.
- [x] Added a Websites section with verified live links: WebGrow24, SeoKit24, HostNode24, FinTax24, PDFPilot24 and RozGar24. HostNode24 and FinTax24 project cards link to their live sites too.
- [x] Added Piyush's WebGrow24 client projects to the Projects section: Punam Oil Depo (punamoildepo.com), ITRefurb (itrefurb.in) and ABMCO (abmco.in), each linking to the live site.
- [x] Used only publicly documented roles, products and descriptions — no invented history or metrics.
- [x] Added reusable components and separate data files.
- [x] Added form validation with a documented `mailto:` fallback (no fake success state).
- [x] Added SEO / Open Graph metadata, favicon, robots.txt, sitemap.xml and Cloudflare `_headers`.
- [x] Respected `prefers-reduced-motion`, keyboard focus and semantic headings.
- [x] Completed the site from Piyush's LinkedIn profile: correct LinkedIn URL, "FullStack AI Coder @ WebGrow24" headline, Palitana (Gujarat, India) location, MKBU education, real email and phone in the Contact section.
- [x] Generated a downloadable resume PDF (`public/Piyush-Rathod-Resume.pdf`) from verified profile data (`resume.html` source) and wired the resume buttons to it.
- [x] Removed dead placeholders: no GitHub links (none found publicly), no sample education/certification entries, no fake email.
- [x] Set the deployed domain `https://piyushrathod.pages.dev` in canonical, Open Graph, robots.txt and sitemap, and generated a 1200×630 `og-image.png`.

## Optional — only if Piyush wants them

- [ ] Employment start dates (not listed on LinkedIn, so the timeline only shows "Present").
- [ ] Certifications (none listed on LinkedIn, so none are shown).
- [ ] Project screenshots (cards currently use a designed placeholder visual).
- [ ] A GitHub profile URL, if one exists — add it to `personal.social` in `src/data/personal.ts`.
- [ ] Website URLs for 24Square and BulkHub24, if they launch public sites — add entries to `src/data/websites.ts`.

## Before each deploy

- [ ] Run `npm run build` after any content change.
- [ ] If `resume.html` changed, regenerate `public/Piyush-Rathod-Resume.pdf` (command in README.md).
