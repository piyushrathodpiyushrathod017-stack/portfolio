import type { SkillCategory } from '../types'

/**
 * Curated from the technologies his work actually touches:
 *  - https://www.webgrow24.com/technologies
 *  - https://seokit24.com/author/piyush-rathod/
 *  - https://www.24squad.in/people/piyush-rathod/
 *
 * No invented proficiency percentages — just tools and how they are used.
 */
export const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend Development',
    description: 'Interfaces built to load fast and stay readable.',
    icon: 'layout',
    items: [
      { name: 'React', detail: 'Component systems' },
      { name: 'Astro', detail: 'Content-driven islands' },
      { name: 'Next.js', detail: 'Hybrid rendering' },
      { name: 'Tailwind CSS', detail: 'Utility-first styling' },
      { name: 'Semantic HTML & CSS', detail: 'Accessible foundations' },
    ],
  },
  {
    title: 'Backend Development',
    description: 'Small, honest services around the front end.',
    icon: 'server',
    items: [
      { name: 'Node.js', detail: 'Service layer' },
      { name: 'NestJS', detail: 'Structured APIs' },
      { name: 'FastAPI', detail: 'Python services' },
      { name: 'REST APIs', detail: 'Integration boundaries' },
      { name: 'Cloudflare Workers', detail: 'Edge compute' },
    ],
  },
  {
    title: 'Programming Languages',
    description: 'The languages used across the stack.',
    icon: 'code',
    items: [
      { name: 'TypeScript', detail: 'Primary language' },
      { name: 'JavaScript', detail: 'Browser and runtime' },
      { name: 'Python', detail: 'Automation and scripting' },
      { name: 'SQL', detail: 'Queries and data shaping' },
      { name: 'Go', detail: 'Scalable services' },
    ],
  },
  {
    title: 'Databases',
    description: 'Storage chosen for the shape of the data.',
    icon: 'database',
    items: [
      { name: 'PostgreSQL', detail: 'Relational core' },
      { name: 'MongoDB', detail: 'Document store' },
      { name: 'Drizzle ORM', detail: 'Type-safe SQL' },
      { name: 'Prisma', detail: 'Schema and migrations' },
      { name: 'Pinecone', detail: 'Vector retrieval' },
    ],
  },
  {
    title: 'Tools & Platforms',
    description: 'The workflow that keeps delivery boring and repeatable.',
    icon: 'tool',
    items: [
      { name: 'Git & GitHub', detail: 'Version control' },
      { name: 'GitHub Actions', detail: 'CI/CD' },
      { name: 'Docker', detail: 'Portable environments' },
      { name: 'Cloudflare', detail: 'CDN, security, edge' },
      { name: 'Playwright', detail: 'Browser testing' },
      { name: 'Lighthouse', detail: 'Performance audits' },
      { name: 'Google Search Console', detail: 'Indexation and crawl data' },
      { name: 'Figma', detail: 'Design handoff' },
    ],
  },
]
