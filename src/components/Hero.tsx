import { ArrowDownRight, ArrowUpRight, Download } from 'lucide-react'
import { personal } from '../data/personal'
import { Reveal } from './Reveal'
import { SmartLink } from './SmartLink'
import { SocialLinks } from './SocialLinks'

export function Hero() {
  return (
    <section id="home" className="scroll-mt-24 overflow-x-clip pt-32 pb-20 sm:pt-40 sm:pb-24" aria-labelledby="hero-title">
      <div className="container-page grid items-center gap-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-20">
        <Reveal>
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-line bg-paper px-3.5 py-1.5">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-accent/30" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span className="font-code text-[10px] font-medium tracking-[0.12em] text-muted uppercase">
                {personal.status}
              </span>
            </div>

            <p className="mt-9 font-code text-[11px] font-medium tracking-[0.2em] text-accent uppercase">
              Hello, I’m
            </p>

            <h1
              id="hero-title"
              className="mt-3 font-heading text-[clamp(2.6rem,6vw,4.5rem)] leading-[1.06] font-semibold tracking-[-0.035em]"
            >
              {personal.name}
            </h1>

            <p className="mt-5 text-lg font-medium text-ink sm:text-xl">
              {personal.role} <span className="mx-1.5 text-line">/</span> {personal.secondaryRole}
              <span className="font-normal text-muted"> at {personal.organization}</span>
            </p>

            <p className="mt-6 max-w-xl text-base leading-[1.75] text-muted sm:text-[17px]">
              {personal.heroLead}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-accent px-5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-ink"
              >
                View projects
                <ArrowDownRight size={16} strokeWidth={2} aria-hidden="true" />
              </a>
              <SmartLink
                href={personal.resumeUrl}
                placeholder={personal.resumePlaceholder}
                title="Add your resume URL in src/data/personal.ts"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-line bg-paper px-5 text-sm font-semibold text-ink transition-all hover:-translate-y-0.5 hover:border-accent-soft hover:text-accent"
              >
                <Download size={16} strokeWidth={1.9} aria-hidden="true" />
                Download resume
              </SmartLink>
            </div>

            <div className="mt-9 flex items-center gap-5">
              <span className="font-code text-[10px] tracking-[0.16em] text-muted uppercase">Elsewhere</span>
              <span className="h-px w-8 bg-line" aria-hidden="true" />
              <SocialLinks links={personal.social} />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="relative mx-auto w-full max-w-[420px] lg:max-w-none">
            <div className="dot-grid pointer-events-none absolute -top-6 right-0 h-40 w-40 opacity-70 sm:-right-6" aria-hidden="true" />
            <figure className="relative overflow-hidden rounded-lg border border-line bg-paper shadow-soft">
              <img
                src={personal.portrait}
                alt={`Portrait of ${personal.name}`}
                width={400}
                height={400}
                fetchPriority="high"
                className="aspect-square w-full object-cover object-top"
              />
              <figcaption className="flex items-center justify-between gap-4 border-t border-line px-5 py-4">
                <div>
                  <span className="font-code text-[9px] tracking-[0.16em] text-muted uppercase">Based in</span>
                  <p className="mt-0.5 text-sm font-semibold">{personal.location}</p>
                </div>
                <div className="text-right">
                  <span className="font-code text-[9px] tracking-[0.16em] text-muted uppercase">Focus</span>
                  <p className="mt-0.5 text-sm font-semibold">{personal.currentFocus[0]}</p>
                </div>
              </figcaption>
            </figure>
            <div className="absolute -bottom-5 -left-3 hidden items-center gap-2 rounded-md border border-line bg-paper px-4 py-2.5 shadow-soft sm:flex">
              <span className="font-code text-[10px] tracking-[0.1em] text-muted">
                {personal.currentFocus.length} ACTIVE SURFACES
              </span>
              <ArrowUpRight size={14} className="text-accent" aria-hidden="true" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
