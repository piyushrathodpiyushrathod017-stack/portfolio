import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Download, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { navigation, personal } from '../data/personal'
import { SmartLink } from './SmartLink'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('#home')
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = navigation
      .map((item) => document.querySelector<HTMLElement>(item.href))
      .filter((section): section is HTMLElement => section !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible[0]) setActive(`#${visible[0].target.id}`)
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0, 0.25, 0.5, 1] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const resumeClasses =
    'inline-flex h-10 items-center justify-center gap-2 rounded-md bg-ink px-4 text-[13px] font-semibold text-white transition-colors hover:bg-accent'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'border-b border-line bg-canvas/90 backdrop-blur-md'
          : 'border-b border-transparent bg-canvas/70 backdrop-blur-sm'
      }`}
    >
      <nav className="container-page flex h-[72px] items-center justify-between" aria-label="Main navigation">
        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="group flex items-center gap-3"
          aria-label={`${personal.name} — back to top`}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-ink font-heading text-[13px] font-semibold tracking-tight text-white transition-colors group-hover:bg-accent">
            {personal.initials}
          </span>
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="text-[13px] font-semibold tracking-tight">{personal.name}</span>
            <span className="font-code text-[10px] tracking-wide text-muted uppercase">
              {personal.organization}
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          <ul className="flex items-center gap-6">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`relative py-2 text-[13px] font-medium transition-colors ${
                    active === item.href ? 'text-accent' : 'text-muted hover:text-ink'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-accent transition-transform duration-300 ${
                      active === item.href ? 'scale-x-100' : 'scale-x-0'
                    }`}
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
          <SmartLink
            href={personal.resumeUrl}
            placeholder={personal.resumePlaceholder}
            title="Add your resume URL in src/data/personal.ts"
            className={resumeClasses}
          >
            <Download size={15} strokeWidth={2} aria-hidden="true" />
            Resume
          </SmartLink>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((value) => !value)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line bg-paper text-ink lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </nav>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="overflow-hidden border-t border-line bg-paper lg:hidden"
          >
            <div className="container-page flex flex-col py-4">
              <ul className="flex flex-col">
                {navigation.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`block border-b border-line py-3 text-sm font-medium ${
                        active === item.href ? 'text-accent' : 'text-ink'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <SmartLink
                href={personal.resumeUrl}
                placeholder={personal.resumePlaceholder}
                title="Add your resume URL in src/data/personal.ts"
                className={`${resumeClasses} mt-5 w-full`}
              >
                <Download size={15} strokeWidth={2} aria-hidden="true" />
                Download resume
              </SmartLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
