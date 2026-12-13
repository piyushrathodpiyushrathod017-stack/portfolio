import { timeline } from '../data/experience'
import type { TimelineEntry } from '../types'
import { Reveal } from './Reveal'
import { Section } from './Section'

const kindLabels: Record<TimelineEntry['kind'], string> = {
  work: 'Experience',
  education: 'Education',
  certification: 'Certification',
}

function TimelineItem({ entry }: { entry: TimelineEntry }) {
  return (
    <li className="relative grid gap-3 lg:grid-cols-2 lg:gap-12">
      <span
        className={`absolute top-2 left-[5px] h-[11px] w-[11px] rounded-full border-2 border-canvas lg:left-1/2 lg:-translate-x-1/2 ${
          entry.placeholder ? 'bg-line' : 'bg-accent'
        }`}
        aria-hidden="true"
      />

      <div className="pl-8 lg:pr-12 lg:pl-0 lg:text-right">
        <div className="flex flex-wrap items-center gap-2 lg:justify-end">
          <span
            className={`font-code text-[10px] font-medium tracking-[0.14em] uppercase ${
              entry.placeholder ? 'text-muted/70' : 'text-accent'
            }`}
          >
            {kindLabels[entry.kind]}
          </span>
          {entry.placeholder && (
            <span className="rounded-sm border border-line bg-canvas px-1.5 py-0.5 font-code text-[9px] tracking-wider text-muted uppercase">
              Sample
            </span>
          )}
        </div>
        <h3 className="mt-2 text-lg font-semibold tracking-[-0.015em]">{entry.role}</h3>
        <p className="mt-1 text-sm font-medium text-muted">{entry.organization}</p>
        <p className="mt-2 font-code text-[11px] tracking-wide text-muted/80">{entry.period}</p>
      </div>

      <div className="pl-8 lg:pl-12">
        <p className="text-[14px] leading-[1.8] text-ink/85">{entry.description}</p>
        {entry.points && entry.points.length > 0 && (
          <ul className="mt-4 space-y-2.5">
            {entry.points.map((point) => (
              <li key={point} className="flex gap-2.5 text-[13px] leading-relaxed text-muted">
                <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-accent-soft" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  )
}

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience & education"
      title="Where the work happens."
      description="Roles at WebGrow24, including the SEOKit24 tools. Education and certification entries are marked samples until real details are added."
    >
      <div className="relative">
        <div className="absolute top-2 bottom-2 left-[10px] w-px bg-line lg:left-1/2" aria-hidden="true" />
        <ul className="space-y-12">
          {timeline.map((entry, index) => (
            <Reveal key={`${entry.kind}-${entry.role}`} delay={Math.min(index * 0.05, 0.2)}>
              <TimelineItem entry={entry} />
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  )
}
