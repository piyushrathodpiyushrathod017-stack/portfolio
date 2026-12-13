import type { TimelineEntry } from '../types'

/**
 * Piyush works at WebGrow24 (confirmed directly by him). Roles below are the
 * titles from his public profiles, attributed to WebGrow24.
 * Education and certifications are clearly marked placeholders — replace
 * them with real details in this file before publishing.
 */
export const timeline: TimelineEntry[] = [
  {
    kind: 'work',
    role: 'AI Web Futurist',
    organization: 'WebGrow24',
    period: 'Present',
    description:
      'Builds the WebGrow24, HostNode24 and FinTax24 surfaces with a forward-leaning, AI-assisted engineering practice.',
    points: [
      'Astro and TypeScript on the front end, Node services in the middle.',
      'Keeps the portfolio current by shipping the small wins from new tools.',
      'Keeps the architecture honest enough to absorb the next one without a rewrite.',
    ],
  },
  {
    kind: 'work',
    role: 'Technical SEO Engineer',
    organization: 'WebGrow24 · SEOKit24',
    period: 'Present',
    description:
      'Builds the SEOKit24 browser tools and investigates the search mechanics behind them.',
    points: [
      'Runs canonical audits and duplicate-content investigations across client sites.',
      'Writes field-tested guides grounded in crawler and Search Console data.',
      'Works across Core Web Vitals, JavaScript SEO, page speed and indexation.',
    ],
  },
  {
    kind: 'education',
    role: 'Degree / field of study',
    organization: 'University / institute',
    period: 'Year – Year',
    description: 'Add your education details in src/data/experience.ts.',
    placeholder: true,
  },
  {
    kind: 'certification',
    role: 'Certification name',
    organization: 'Issuing organisation',
    period: 'Year',
    description: 'Add any certifications in src/data/experience.ts.',
    placeholder: true,
  },
]
