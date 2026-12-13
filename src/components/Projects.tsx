import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { projects } from '../data/projects'
import type { Project } from '../types'
import { Reveal } from './Reveal'
import { Section } from './Section'
import { SmartLink } from './SmartLink'

function ProjectCard({ project }: { project: Project }) {
  const linkClasses =
    'inline-flex items-center gap-1.5 text-[13px] font-semibold text-accent transition-colors hover:text-ink'

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-paper transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-surface">
        {project.image ? (
          <>
            <img
              src={project.image}
              alt={`Screenshot of the ${project.title} website`}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute top-4 left-4 rounded-sm bg-paper/90 px-2.5 py-1 font-code text-[9px] tracking-[0.14em] text-muted uppercase backdrop-blur-sm">
              {project.kind}
            </span>
          </>
        ) : (
          <>
            <div className="dot-grid absolute inset-0 opacity-60 transition-transform duration-500 group-hover:scale-105" aria-hidden="true" />
            <div className="relative flex h-full flex-col p-6">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-line" />
                <span className="h-2 w-2 rounded-full bg-line" />
                <span className="h-2 w-2 rounded-full bg-line" />
                <span className="ml-3 font-code text-[9px] tracking-[0.14em] text-muted uppercase">
                  {project.kind}
                </span>
              </div>
              <div className="mt-auto">
                <span
                  className="font-code text-[11px] font-medium tracking-[0.16em] uppercase"
                  style={{ color: project.accent }}
                >
                  {project.title}
                </span>
                <div className="mt-3 h-[3px] w-20 rounded-full" style={{ backgroundColor: project.accent }} aria-hidden="true" />
                <div className="mt-2 h-[3px] w-12 rounded-full bg-line" aria-hidden="true" />
              </div>
            </div>
          </>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-xl font-semibold tracking-[-0.02em]">{project.title}</h3>
          <span className="font-code text-[10px] tracking-wide text-muted uppercase">{project.kind}</span>
        </div>

        <p className="mt-4 text-[14px] leading-[1.75] text-muted">{project.description}</p>
        <p className="mt-3 border-l-2 border-line pl-3 text-[13px] leading-relaxed text-ink/80">
          {project.contribution}
        </p>

        <ul className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-sm bg-surface px-2.5 py-1 font-code text-[10px] tracking-wide text-muted"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-5">
          <SmartLink
            href={project.liveUrl}
            placeholder={project.linksPlaceholder || !project.liveUrl}
            title="Add the live URL in src/data/projects.ts"
            className={linkClasses}
          >
            <ExternalLink size={14} strokeWidth={2} aria-hidden="true" />
            Live site
          </SmartLink>
          <ArrowUpRight size={14} className="ml-auto text-line" aria-hidden="true" />
        </div>
      </div>
    </article>
  )
}

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Selected work"
      title="Products built, not mockups."
      description="Client websites built at WebGrow24, plus product surfaces from the same team. Descriptions stay close to what is publicly documented — no invented metrics."
      surface
    >
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project, index) => (
          <Reveal key={project.title} delay={Math.min(index * 0.06, 0.2)} className="h-full">
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
