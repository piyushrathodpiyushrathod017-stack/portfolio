import {personal} from '../data/personal'
import { Reveal } from './Reveal'
import { Section } from './Section'

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="Engineering, with a search mindset."
      surface
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
        <Reveal>
          <div>
            <blockquote className="border-l-2 border-accent pl-6">
              <p className="font-heading text-2xl leading-snug font-semibold tracking-[-0.02em] sm:text-[28px]">
                {personal.philosophyTitle}
              </p>
            </blockquote>
            <p className="mt-7 max-w-md text-base leading-[1.8] text-muted">{personal.philosophy}</p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="space-y-5">
            {personal.intro.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="text-base leading-[1.85] text-ink/85 sm:text-[17px]">
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
        <Reveal className="bg-paper p-7 sm:p-8">
          <h3 className="font-code text-[10px] font-medium tracking-[0.18em] text-accent uppercase">
            Technical interests
          </h3>
          <ul className="mt-5 flex flex-wrap gap-2">
            {personal.interests.map((interest) => (
              <li
                key={interest}
                className="rounded-sm border border-line bg-canvas px-3 py-1.5 text-[13px] text-ink/80"
              >
                {interest}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.08} className="bg-paper p-7 sm:p-8">
          <h3 className="font-code text-[10px] font-medium tracking-[0.18em] text-accent uppercase">
            Currently building
          </h3>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {personal.currentFocus.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-[13px] font-medium text-ink/85">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent-soft" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  )
}
