import { Code2, Database, LayoutTemplate, Server, Wrench } from 'lucide-react'
import { skillCategories } from '../data/skills'
import type { SkillCategory } from '../types'
import { Reveal } from './Reveal'
import { Section } from './Section'

const categoryIcons = {
  layout: LayoutTemplate,
  server: Server,
  code: Code2,
  database: Database,
  tool: Wrench,
} satisfies Record<SkillCategory['icon'], typeof LayoutTemplate>

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Technical skills"
      title="A stack chosen for the problem."
      description="The tools below are the ones that show up in real work — front end through edge, plus the search and performance practice around them."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category, index) => {
          const Icon = categoryIcons[category.icon]

          return (
            <Reveal key={category.title} delay={Math.min(index * 0.05, 0.25)} className="h-full">
              <article className="flex h-full flex-col rounded-lg border border-line bg-paper p-6 transition-colors hover:border-accent-soft sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line bg-canvas text-accent">
                    <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="font-code text-[10px] tracking-[0.12em] text-muted/70">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-6 text-[17px] font-semibold tracking-[-0.01em]">{category.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">{category.description}</p>

                <ul className="mt-6 border-t border-line pt-5">
                  {category.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-baseline justify-between gap-3 py-1.5 text-[13px]"
                    >
                      <span className="font-medium text-ink/90">{item.name}</span>
                      {item.detail && <span className="text-right text-[11px] text-muted">{item.detail}</span>}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
