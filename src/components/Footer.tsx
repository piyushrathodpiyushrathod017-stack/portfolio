import { ArrowUp } from 'lucide-react'
import { navigation, personal } from '../data/personal'
import { SocialLinks } from './SocialLinks'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line bg-canvas">
      <div className="container-page py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-md bg-ink font-heading text-[13px] font-semibold text-white">
                {personal.initials}
              </span>
              <span className="text-[15px] font-semibold tracking-tight">{personal.name}</span>
            </div>
            <p className="mt-4 text-[13px] leading-relaxed text-muted">
              {personal.role} and {personal.secondaryRole} at {personal.organization}. Building fast,
              search-friendly surfaces with a stack chosen for the job.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:gap-16">
            <div>
              <h2 className="font-code text-[10px] font-medium tracking-[0.18em] text-accent uppercase">
                Navigate
              </h2>
              <ul className="mt-4 space-y-2.5">
                {navigation.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="text-[13px] text-muted transition-colors hover:text-ink">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-code text-[10px] font-medium tracking-[0.18em] text-accent uppercase">
                Elsewhere
              </h2>
              <SocialLinks links={personal.social} variant="inline" className="mt-4 flex-col items-start gap-3" />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
          <p className="font-code text-[10px] tracking-wide text-muted">
            © {year} {personal.name}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 text-[12px] font-medium text-muted transition-colors hover:text-accent"
          >
            Back to top
            <ArrowUp size={14} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}
