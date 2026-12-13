import { ArrowUpRight, Mail } from 'lucide-react'
import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { contactCopy, personal } from '../data/personal'
import { Reveal } from './Reveal'
import { Section } from './Section'
import { SocialLinks } from './SocialLinks'

interface FormValues {
  name: string
  email: string
  subject: string
  message: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

const emptyForm: FormValues = { name: '', email: '', subject: '', message: '' }
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {}

  if (values.name.trim().length < 2) errors.name = 'Please enter your name.'
  if (!emailPattern.test(values.email.trim())) errors.email = 'Enter a valid email address.'
  if (values.subject.trim().length < 3) errors.subject = 'Add a short subject.'
  if (values.message.trim().length < 10) errors.message = 'Please write at least 10 characters.'

  return errors
}

export function Contact() {
  const [values, setValues] = useState<FormValues>(emptyForm)
  const [errors, setErrors] = useState<FormErrors>({})

  const update = (field: keyof FormValues) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((current) => ({ ...current, [field]: event.target.value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) return

    const subject = encodeURIComponent(`[Portfolio] ${values.subject.trim()}`)
    const body = encodeURIComponent(
      `${values.message.trim()}\n\n— ${values.name.trim()}\n${values.email.trim()}`,
    )
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`
  }

  const fieldClass =
    'mt-2 block w-full rounded-md border border-line bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 transition-colors hover:border-accent-soft focus:border-accent focus:outline-none'
  const labelClass = 'block font-code text-[10px] font-medium tracking-[0.14em] text-muted uppercase'
  const errorClass = 'mt-1.5 block text-[12px] text-destructive'

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title={contactCopy.heading}
      description={contactCopy.lead}
      surface
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
        <Reveal>
          <div className="flex flex-col h-full">
            <div className="border-t border-line pt-7">
              <span className="font-code text-[10px] font-medium tracking-[0.18em] text-accent uppercase">
                Email
              </span>
              <p className="mt-3 text-lg font-medium break-all">
                <a
                  href={`mailto:${personal.email}`}
                  className="transition-colors hover:text-accent"
                >
                  {personal.email}
                </a>
              </p>
              <p className="mt-3 max-w-sm text-[13px] leading-relaxed text-muted">{contactCopy.formNote}</p>
            </div>

            <div className="mt-10 border-t border-line pt-7">
              <span className="font-code text-[10px] font-medium tracking-[0.18em] text-accent uppercase">
                Phone
              </span>
              <p className="mt-3 text-lg font-medium">
                <a href={personal.phoneHref} className="transition-colors hover:text-accent">
                  {personal.phone}
                </a>
              </p>
              <p className="mt-3 max-w-sm text-[13px] leading-relaxed text-muted">
                Based in Palitana, Gujarat, India.
              </p>
            </div>

            <div className="mt-10 border-t border-line pt-7">
              <span className="font-code text-[10px] font-medium tracking-[0.18em] text-accent uppercase">
                Profiles
              </span>
              <SocialLinks links={personal.social} variant="inline" className="mt-4 gap-x-6 gap-y-3" />
            </div>

            <div className="mt-auto hidden items-center gap-2 pt-10 text-[13px] text-muted lg:flex">
              <Mail size={15} strokeWidth={1.75} aria-hidden="true" />
              Usually replies within a working week.
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-lg border border-line bg-paper p-6 sm:p-8"
            aria-label="Contact form"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className={labelClass}>
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  onChange={update('name')}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'error-name' : undefined}
                  className={fieldClass}
                  placeholder="Your name"
                />
                {errors.name && <span id="error-name" className={errorClass}>{errors.name}</span>}
              </div>

              <div>
                <label htmlFor="contact-email" className={labelClass}>
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={update('email')}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'error-email' : undefined}
                  className={fieldClass}
                  placeholder="you@example.com"
                />
                {errors.email && <span id="error-email" className={errorClass}>{errors.email}</span>}
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="contact-subject" className={labelClass}>
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={values.subject}
                onChange={update('subject')}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'error-subject' : undefined}
                className={fieldClass}
                placeholder="What would you like to discuss?"
              />
              {errors.subject && <span id="error-subject" className={errorClass}>{errors.subject}</span>}
            </div>

            <div className="mt-5">
              <label htmlFor="contact-message" className={labelClass}>
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={values.message}
                onChange={update('message')}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'error-message' : undefined}
                className={`${fieldClass} resize-y`}
                placeholder="A few lines about the project…"
              />
              {errors.message && <span id="error-message" className={errorClass}>{errors.message}</span>}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-ink px-6 text-sm font-semibold text-white transition-colors hover:bg-accent"
              >
                Compose email
                <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
              </button>
              <span className="font-code text-[10px] tracking-wide text-muted">NO SERVER SUBMISSION</span>
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}
