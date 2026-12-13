import type { ContactCopy, NavItem, PersonalInfo } from '../types'

/**
 * Identity, copy and links.
 * Roles and products come from the public profiles cited in README.md.
 * Piyush confirmed directly that he works at WebGrow24 — that is the only
 * employer attributed anywhere in this portfolio.
 *
 * Anything marked `placeholder` is a deliberate editable stand-in. Replace it
 * with real details before publishing — see README.md.
 */
export const personal: PersonalInfo = {
  name: 'Piyush Rathod',
  initials: 'PR',
  role: 'AI Web Futurist',
  secondaryRole: 'Technical SEO Engineer',
  organization: 'WebGrow24',
  status: 'Working at WebGrow24',
  location: 'India',
  portrait: '/piyush-portrait.jpg',

  heroHeading: 'Engineering the web that thinks ahead.',
  heroLead:
    "I'm Piyush Rathod, an AI web futurist and technical SEO engineer at WebGrow24. I work on the WebGrow24, HostNode24 and FinTax24 surfaces, plus the SEOKit24 browser tools — with TypeScript and Astro on the front end and Node services in the middle.",

  intro: [
    'I work at the intersection of engineering and search. My day-to-day is split between shipping product surfaces at WebGrow24 and digging through crawlers, canonical tags and Search Console data to find out why a page is not doing what it should.',
    'The futurist part of the job is keeping the portfolio current: testing where the LLM toolchain genuinely saves time, and where it costs more than it gives. The engineer part is keeping the architecture honest enough to absorb the next tool without a rewrite.',
  ],

  philosophyTitle: 'The right tool for the job.',
  philosophy:
    'I am vendor-neutral by habit. I would rather pick a boring, well-understood tool that fits the problem than chase a trendy stack that has to be replaced in a year. Performance and crawlability are design constraints, not an afterthought.',

  interests: [
    'Technical SEO',
    'Core Web Vitals',
    'JavaScript SEO',
    'Performance audits',
    'Browser internals',
    'Indexation',
    'LLM toolchains',
    'Edge rendering',
  ],
  currentFocus: ['WebGrow24', 'HostNode24', 'FinTax24', 'SEOKit24'],

  email: 'hello@yourdomain.com',
  emailPlaceholder: true,
  resumeUrl: '',
  resumePlaceholder: true,

  social: [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/piyush-rathod-3668a5427',
      icon: 'linkedin',
    },
    {
      label: 'GitHub',
      href: '',
      icon: 'github',
      placeholder: true,
    },
    {
      label: 'WebGrow24',
      href: 'https://www.webgrow24.com/',
      icon: 'globe',
    },
    {
      label: 'SEOKit24 author',
      href: 'https://seokit24.com/author/piyush-rathod/',
      icon: 'globe',
    },
  ],
}

export const navigation: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export const contactCopy: ContactCopy = {
  heading: 'Let’s build something that holds up.',
  lead: 'If you are working on a product that needs careful engineering, fast pages and search that actually works, I would like to hear about it.',
  formNote:
    'This form opens your email app with the message pre-filled — nothing is submitted to a server. Replace the placeholder address in src/data/personal.ts to make it live.',
}
