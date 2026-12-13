# Project structure

```
portfolio/
├── index.html                 # SEO + Open Graph metadata, fonts, mount point
├── resume.html                # Printable resume source (regenerates the PDF below)
├── public/
│   ├── piyush-portrait.jpg     # Real portrait from his public profile
│   ├── Piyush-Rathod-Resume.pdf # Downloadable resume (generated from resume.html)
│   ├── favicon.png             # PR monogram favicon (from Piyush's logo)
│   ├── apple-touch-icon.png    # Full PR logo for touch icons
│   ├── og-image.png            # 1200×630 social share card
│   ├── screenshots/            # Real live screenshots of the project websites
│   ├── robots.txt              # Search engine directives
│   ├── sitemap.xml             # Single-page sitemap
│   └── _headers                # Cloudflare Pages headers + asset caching
├── src/
│   ├── main.tsx                # React entry point
│   ├── App.tsx                 # Section composition + skip link
│   ├── index.css               # Tailwind import, design tokens, base styles
│   ├── types/
│   │   └── index.ts            # Shared TypeScript interfaces
│   ├── data/                   # All editable content (no JSX)
│   │   ├── personal.ts         # Identity, copy, links, navigation
│   │   ├── skills.ts           # Skill categories
│   │   ├── projects.ts         # Project cards
│   │   ├── websites.ts         # Official brand website links
│   │   └── experience.ts       # Timeline entries
│   └── components/
│       ├── Navbar.tsx          # Sticky nav, active section, mobile menu
│       ├── Hero.tsx            # Introduction + CTAs + portrait
│       ├── About.tsx           # Editorial overview, interests, focus
│       ├── Skills.tsx          # Skill category cards
│       ├── Projects.tsx        # Reusable project card + grid
│       ├── Websites.tsx        # Brand website link cards
│       ├── Experience.tsx      # Work / education / certification timeline
│       ├── Contact.tsx         # Validated mailto fallback form
│       ├── Footer.tsx          # Brand, links, back to top
│       ├── Section.tsx         # Shared section header/layout
│       ├── Reveal.tsx          # Motion fade/slide wrapper
│       └── SmartLink.tsx       # Placeholder-aware link renderer
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── README.md
└── todos.md
```

## Component conventions

- Components never import hard-coded personal content — everything comes from `src/data/`.
- `Section` owns section spacing, the eyebrow marker and the heading hierarchy.
- `Reveal` is the only place scroll animations are configured; it honours reduced motion.
- `SmartLink` turns unset links into visibly disabled elements rather than broken anchors.
- Tailwind utility classes use the token names from `@theme` (e.g. `bg-canvas`, `text-muted`, `border-line`).
