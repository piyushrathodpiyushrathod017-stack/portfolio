import type { ReactNode } from 'react'

interface SmartLinkProps {
  href?: string
  placeholder?: boolean
  children: ReactNode
  className?: string
  title?: string
  external?: boolean
}

const PLACEHOLDER_TITLE = 'Add the real URL in src/data — this is an editable placeholder.'

/**
 * Renders a real anchor when a URL exists, or an explicitly disabled element
 * when the destination is still a placeholder. No fake or broken links.
 */
export function SmartLink({
  href,
  placeholder,
  children,
  className = '',
  title,
  external,
}: SmartLinkProps) {
  if (placeholder || !href) {
    return (
      <span
        aria-disabled="true"
        title={title ?? PLACEHOLDER_TITLE}
        className={`cursor-not-allowed opacity-45 ${className}`}
      >
        {children}
      </span>
    )
  }

  const isExternal = external ?? /^https?:\/\//.test(href)

  return (
    <a
      href={href}
      download={href.endsWith('.pdf') ? '' : undefined}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      className={className}
    >
      {children}
    </a>
  )
}
