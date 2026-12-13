import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

interface SectionProps {
  id: string
  eyebrow: string
  title: string
  description?: string
  children: ReactNode
  className?: string
  surface?: boolean
}

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className = '',
  surface = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-24 py-20 sm:py-24 ${surface ? 'border-y border-line bg-surface' : ''} ${className}`}
      aria-labelledby={`${id}-title`}
    >
      <div className="container-page">
        <Reveal>
          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-7 bg-accent" aria-hidden="true" />
              <span className="font-code text-[11px] font-medium tracking-[0.18em] text-accent uppercase">
                {eyebrow}
              </span>
            </div>
            <h2 id={`${id}-title`} className="text-3xl leading-tight font-semibold sm:text-4xl">
              {title}
            </h2>
            {description && (
              <p className="mt-4 text-base leading-relaxed text-muted sm:text-[17px]">
                {description}
              </p>
            )}
          </div>
        </Reveal>

        <div className="mt-12">{children}</div>
      </div>
    </section>
  )
}
