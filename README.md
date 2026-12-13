# Piyush Rathod — Portfolio

A premium, single-page developer portfolio built with React, Vite, TypeScript, Tailwind CSS v4, Motion and Lucide React. Designed as a calm corporate site: light palette, disciplined typography, generous whitespace and restrained interaction.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build

```bash
npm run build     # type-check + build to dist/
npm run preview   # serve the production build locally
```

## Deploy on Cloudflare Pages

1. Push this folder to a Git repository.
2. In Cloudflare Pages, create a project and connect that repository.
3. Set:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Node version:** 20 or newer (set `NODE_VERSION=22` if needed)
4. No environment variables or server-side runtime are required — this is a fully static site.
5. After the first deploy, replace the placeholder domain in `index.html`, `public/robots.txt` and `public/sitemap.xml` with your real Pages URL.

`public/_headers` adds small security headers and long-lived caching for built assets; Cloudflare Pages applies it automatically.

## Where to update content

All editable content lives in `src/data/`. You do not need to touch components to change it.

| File | What it holds |
| --- | --- |
| `src/data/personal.ts` | Name, roles, intro copy, interests, email, resume URL and social links |
| `src/data/skills.ts` | Skill categories and their items |
| `src/data/projects.ts` | Project cards, tags and links |
| `src/data/experience.ts` | Work history, education and certifications |
| `index.html` | Page title, description, Open Graph tags and fonts |
| `public/` | Portrait, favicon, OG image, robots.txt, sitemap.xml |

### Placeholder content — replace before publishing

The following values are deliberate, clearly marked placeholders because no verified source was available. They are flagged in the UI so nothing pretends to work:

- `personal.email` — contact form is a documented `mailto:` fallback and will not submit until this is real.
- `personal.resumeUrl` — resume buttons are disabled until a real URL is set.
- The GitHub social link — disabled until a real profile URL is set.
- `timeline` education and certification entries — marked **Sample**.
- `projects.ts` source links — no public repositories are claimed; live links are used only for publicly documented sites.
- Canonical / OG / sitemap URL (`https://example.com/`) — replace with the deployed domain.
- `public/og-image.svg` — replace with a 1200×630 PNG for the broadest social-crawler support.

### Real source material

Identity, roles, products and skills were taken from public profiles, without inventing history or metrics:

- <https://seokit24.com/author/piyush-rathod/>
- <https://www.webgrow24.com/technologies>
- Piyush confirmed directly that he works at WebGrow24, and asked that no other company name be written on the site. WebGrow24 is therefore the only employer attributed anywhere in this portfolio.

## Design tokens

Colours, fonts and shadows are defined once in `src/index.css` under `@theme`:

- Background `#FAFAF8`, surface `#F1F3F5`, ink `#20252B`, muted `#68717D`
- Accent `#315E91`, soft accent `#527DA8`, borders `#E3E7EB`
- Headings Manrope, body Inter, technical labels JetBrains Mono

Change a token there and every component follows.

## Accessibility

- Semantic section/heading structure and a skip link.
- Visible keyboard focus rings.
- Form fields with labels, `aria-invalid` and error descriptions.
- All motion is disabled when `prefers-reduced-motion: reduce` is set.
