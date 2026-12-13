import { Github, Globe2, Linkedin, Mail } from 'lucide-react'
import type { SocialIcon, SocialLink } from '../types'
import { SmartLink } from './SmartLink'

const iconMap: Record<SocialIcon, typeof Github> = {
  github: Github,
  linkedin: Linkedin,
  globe: Globe2,
  mail: Mail,
}

interface SocialLinksProps {
  links: SocialLink[]
  variant?: 'icons' | 'inline'
  className?: string
}

export function SocialLinks({ links, variant = 'icons', className = '' }: SocialLinksProps) {
  return (
    <ul className={`flex flex-wrap items-center gap-2 ${className}`}>
      {links.map((link) => {
        const Icon = iconMap[link.icon]
        const isInline = variant === 'inline'

        return (
          <li key={link.label}>
            <SmartLink
              href={link.href}
              placeholder={link.placeholder}
              title={link.placeholder ? `Set your ${link.label} URL in src/data/personal.ts` : link.label}
              className={
                isInline
                  ? 'group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent'
                  : 'inline-flex h-10 w-10 items-center justify-center rounded-md border border-line bg-paper text-muted transition-all hover:-translate-y-0.5 hover:border-accent-soft hover:text-accent'
              }
            >
              <Icon size={isInline ? 16 : 17} strokeWidth={1.75} aria-hidden="true" />
              {isInline ? <span>{link.label}</span> : <span className="sr-only">{link.label}</span>}
            </SmartLink>
          </li>
        )
      })}
    </ul>
  )
}
