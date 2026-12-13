export type SocialIcon = 'github' | 'linkedin' | 'globe' | 'mail'

export interface SocialLink {
  label: string
  href: string
  icon: SocialIcon
  /** True when the URL is an editable placeholder, not a real destination. */
  placeholder?: boolean
}

export interface NavItem {
  label: string
  href: string
}

export interface PersonalInfo {
  name: string
  initials: string
  role: string
  secondaryRole: string
  organization: string
  status: string
  location: string
  portrait: string
  heroHeading: string
  heroLead: string
  intro: string[]
  philosophyTitle: string
  philosophy: string
  interests: string[]
  currentFocus: string[]
  email: string
  phone: string
  phoneHref: string
  resumeUrl: string
  social: SocialLink[]
}

export interface SkillItem {
  name: string
  detail?: string
}

export interface SkillCategory {
  title: string
  description: string
  icon: 'layout' | 'server' | 'code' | 'database' | 'tool'
  items: SkillItem[]
}

export interface Project {
  title: string
  kind: string
  description: string
  contribution: string
  tags: string[]
  accent: string
  image?: string
  liveUrl?: string
  sourceUrl?: string
  linksPlaceholder?: boolean
}

export interface WebsiteItem {
  name: string
  description: string
  url: string
  domain: string
}

export interface TimelineEntry {
  role: string
  organization: string
  period: string
  description: string
  points?: string[]
  kind: 'work' | 'education' | 'certification'
  placeholder?: boolean
}

export interface ContactCopy {
  heading: string
  lead: string
  formNote: string
}
