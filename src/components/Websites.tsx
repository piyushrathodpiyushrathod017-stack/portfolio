import { ArrowUpRight } from 'lucide-react'
import { websites } from '../data/websites'
import { Reveal } from './Reveal'
import { Section } from './Section'

export function Websites() {
  return (
    <Section
      id="websites"
      eyebrow="Websites"
      title="Websites to explore."
      description="Official websites from the same brand family as WebGrow24 — web design, hosting, tax compliance, jobs, PDF tools and SEO. Open any card to visit the live site."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {websites.map((site, index) => (
          <Reveal key={site.name} delay={Math.min(index * 0.05, 0.25)} className="h-full">
            <a
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit the ${site.name} website`}
              className="group flex h-full flex-col rounded-lg border border-line bg-paper p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent-soft hover:shadow-lift"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-code text-[10px] tracking-[0.12em] text-muted uppercase">
                  {site.domain}
                </span>
                <ArrowUpRight
                  size={16}
                  className="shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-[-0.015em]">{site.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{site.description}</p>
              <span className="mt-auto pt-5 text-[13px] font-semibold text-accent">Visit website</span>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
