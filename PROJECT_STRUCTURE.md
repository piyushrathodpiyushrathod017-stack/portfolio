# Project structure

```
portfolio/
├── index.html                 # SEO + Open Graph metadata, fonts, mount point
├── public/
│   ├── piyush-portrait.jpg     # Real portrait from the public 24Squad profile
│   ├── favicon.svg             # Monogram favicon
│   ├── og-image.svg            # Social share card (replace with PNG for production)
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
│   │   └── experience.ts       # Timeline entries
│   └── components/
│       ├── Navbar.tsx          # Sticky nav, active section, mobile menu
│       ├── Hero.tsx            # Introduction + CTAs + portrait
│       ├── About.tsx           # Editorial overview, interests, focus
│       ├── Skills.tsx          # Skill category cards
│       ├── Projects.tsx        # Reusable project card + grid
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
