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
| `src/data/personal.ts` | Name, roles, intro copy, interests, email, phone, resume URL and social links |
| `src/data/skills.ts` | Skill categories and their items |
| `src/data/projects.ts` | Project cards, tags and links |
| `src/data/websites.ts` | Official brand website links in the Websites section |
| `src/data/experience.ts` | Work history and education |
| `resume.html` | Printable resume source — regenerate the PDF after editing (command below) |
| `index.html` | Page title, description, Open Graph tags and fonts |
| `public/` | Portrait, favicon, OG image (PNG), resume PDF, robots.txt, sitemap.xml |

### Content notes

There are no placeholder values left on the site. Details were completed from Piyush's LinkedIn profile and public profiles:

- Email and phone come from his LinkedIn contact info; the contact form is a documented `mailto:` fallback to that real address.
- Headline ("FullStack AI Coder @ WebGrow24 | Web Application Development"), location (Palitana, Gujarat, India) and education (Maharaja Krishnakumarsinhji Bhavnagar University) come from LinkedIn. No certifications or employment dates are listed there, so none are shown.
- The resume buttons download `public/Piyush-Rathod-Resume.pdf`, generated from `resume.html`. To regenerate after editing `resume.html`:

  ```bash
  chrome --headless=new --no-pdf-header-footer --print-to-pdf=public/Piyush-Rathod-Resume.pdf resume.html
  ```

- No public GitHub profile was found, so no GitHub links are shown instead of dead placeholders.
- Canonical, Open Graph, robots.txt and sitemap use the deployed domain `https://piyushrathod.pages.dev`.

### Real source material

Identity, roles, products and skills were taken from public profiles, without inventing history or metrics:

- LinkedIn: <https://www.linkedin.com/in/piyush-vipulbhai-rathod-07267a424>
- <https://seokit24.com/author/piyush-rathod/>
- <https://www.webgrow24.com/technologies>
- The group's public brand directory, for the official website links in the Websites section (WebGrow24, SeoKit24, HostNode24, FinTax24, PDFPilot24, RozGar24). Brands without a live public website are not linked.
- Piyush confirmed directly that he works at WebGrow24, and asked that no other company name be written on the site. WebGrow24 is therefore the only employer attributed anywhere in this portfolio.

## Design tokens

Colours, fonts and shadows are defined once in `src/index.css` under `@theme`:

- Background `#FAFAF8`, surface `#F1F3F5`, ink `#20252B`, muted `#68717D`
- Accent `#315E91`, soft accent `#527DA8`, borders `#E3E7EB`
- Headings and the PIYUSHRATHOD logo wordmark: Playfair Display (elegant serif); body Inter, technical labels JetBrains Mono; Manrope kept as a sans fallback

Change a token there and every component follows.

## Accessibility

- Semantic section/heading structure and a skip link.
- Visible keyboard focus rings.
- Form fields with labels, `aria-invalid` and error descriptions.
- All motion is disabled when `prefers-reduced-motion: reduce` is set.
