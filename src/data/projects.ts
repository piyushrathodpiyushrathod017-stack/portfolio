import type { Project } from '../types'

/**
 * Client projects built at WebGrow24 and product surfaces, each with a real
 * screenshot of the live website (public/screenshots/). Descriptions stay
 * close to what the live sites say — no invented metrics or repository URLs.
 */
export const projects: Project[] = [
  {
    title: 'Punam Oil Depo',
    kind: 'Client project',
    description:
      'Cold-filtered and refined cooking oils from Palitana, Gujarat — groundnut, palm, soyabean and sunflower, with batch traceability and depot enquiry.',
    contribution: 'Built at WebGrow24 as a client website — product pages, factory locator with batch check, and enquiry flow.',
    tags: ['Product catalogue', 'Factory locator', 'Enquiry flow'],
    accent: '#315e91',
    image: '/screenshots/punam-oil-depo.jpg',
    liveUrl: 'https://www.punamoildepo.com/',
  },
  {
    title: 'ITRefurb',
    kind: 'Client project',
    description:
      'Refurbished IT equipment storefront — networking, servers, CCTV, VoIP and desktops with a 5-step QC process and WhatsApp ordering.',
    contribution: 'Built at WebGrow24 as a client storefront — catalogue, category browsing and WhatsApp enquiry flow.',
    tags: ['Next.js', 'E-commerce', 'Catalogue'],
    accent: '#527da8',
    image: '/screenshots/itrefurb.jpg',
    liveUrl: 'https://www.itrefurb.in/',
  },
  {
    title: 'ABMCO',
    kind: 'Client project',
    description:
      'Website for A B Musani And Company, Chartered Accountants in Hyderabad — income tax, GST, audit and compliance services, plus free tax calculators.',
    contribution: 'Built at WebGrow24 as a client website — services, calculators, team pages and blog.',
    tags: ['Next.js', 'Services', 'Calculators'],
    accent: '#20252b',
    image: '/screenshots/abmco.jpg',
    liveUrl: 'https://abmco.in/',
  },
  {
    title: 'WebGrow24',
    kind: 'Product platform',
    description:
      'Websites and online stores for small businesses, with published prices and a fixed scope. A broad, production-tested technology stack kept vendor-neutral.',
    contribution: 'Builds and maintains product surfaces with Astro, TypeScript and Node services.',
    tags: ['Astro', 'TypeScript', 'Node.js', 'Core Web Vitals'],
    accent: '#315e91',
    image: '/screenshots/webgrow24.jpg',
    liveUrl: 'https://www.webgrow24.com/',
  },
  {
    title: 'SEOKit24',
    kind: 'Browser tools',
    description:
      'Free browser-only SEO tools, in-depth guides and a field-tested blog. No signup, no paywall, no tracking.',
    contribution:
      'Builds the browser tools and grounds them in canonical audits and duplicate-content investigations.',
    tags: ['JavaScript', 'Technical SEO', 'Performance', 'Indexation'],
    accent: '#527da8',
    image: '/screenshots/seokit24.jpg',
    liveUrl: 'https://seokit24.com/',
  },
  {
    title: 'HostNode24',
    kind: 'Hosting platform',
    description:
      'Managed app hosting, databases, and object storage in Palitana, Gujarat — DPDP-compliant, billed in rupees, deployed in one click.',
    contribution: 'Works across the product surface, keeping the deployment story simple and repeatable.',
    tags: ['Hosting', 'Docker', 'PostgreSQL', 'CI/CD'],
    accent: '#20252b',
    image: '/screenshots/hostnode24.jpg',
    liveUrl: 'https://www.hostnode24.in/',
  },
  {
    title: 'FinTax24',
    kind: 'Product surface',
    description:
      'GST registration and filing, income tax, MSME registration, FSSAI licensing, audits, and statutory compliance for Indian SMBs.',
    contribution: 'Builds and maintains the surface as part of the WebGrow24 team.',
    tags: ['TypeScript', 'Node.js', 'Astro'],
    accent: '#68717d',
    image: '/screenshots/fintax24.jpg',
    liveUrl: 'https://www.fintax24.in/',
  },
]
