import type { Project } from '../types'

/**
 * Products and surfaces sourced from the public profiles below. Descriptions
 * are deliberately conservative — no invented metrics, completion claims or
 * repository URLs. Update this file when there is something new to show.
 */
export const projects: Project[] = [
  {
    title: 'WebGrow24',
    kind: 'Product platform',
    description:
      'Websites and online stores for small businesses, with published prices and a fixed scope. A broad, production-tested technology stack kept vendor-neutral.',
    contribution: 'Builds and maintains product surfaces with Astro, TypeScript and Node services.',
    tags: ['Astro', 'TypeScript', 'Node.js', 'Core Web Vitals'],
    accent: '#315e91',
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
    liveUrl: 'https://seokit24.com/',
  },
  {
    title: 'HostNode24',
    kind: 'Developer platform',
    description:
      'A self-hosted platform-as-a-service for production, staging and preview environments.',
    contribution: 'Works across the product surface, keeping the deployment story simple and repeatable.',
    tags: ['Docker', 'Cloudflare', 'Node.js', 'CI/CD'],
    accent: '#20252b',
    linksPlaceholder: true,
  },
  {
    title: 'FinTax24',
    kind: 'Product surface',
    description:
      'One of the product surfaces built at WebGrow24 — kept current as new tools earn their place.',
    contribution: 'Builds and maintains the surface as part of the WebGrow24 team.',
    tags: ['TypeScript', 'Node.js', 'Astro'],
    accent: '#68717d',
    linksPlaceholder: true,
  },
]
