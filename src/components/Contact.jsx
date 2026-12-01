import { useState } from 'react'
import { personal } from '../data/portfolio.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import {
  CheckIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  SendIcon,
} from './icons.jsx'

const inputClass =
  'w-full rounded-xl border border-ink/10 bg-paper px-4 py-3.5 text-sm text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-accent focus:ring-2 focus:ring-accent/15'

export default function Contact() {
  const { t } = useLanguage()
  const [sent, setSent] = useState(false)

  // Hanya tampilan: tidak ada backend, jadi tidak ada email yang dikirim.
  const handleSubmit = (event) => {
    event.preventDefault()
    event.currentTarget.reset()
    setSent(true)
  }

  const contacts = [
    {
      key: 'email',
      value: personal.email,
      href: `mailto:${personal.email}`,
      icon: MailIcon,
    },
    {
      key: 'linkedin',
      value: t('contact.linkedinValue'),
      href: personal.linkedin,
      icon: LinkedinIcon,
    },
    {
      key: 'github',
      value: t('contact.githubValue'),
      href: personal.github,
      icon: GithubIcon,
    },
  ]

  return (
    <section id="kontak" className="bg-white py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          number="03"
          label={t('contact.label')}
          title={t('contact.heading')}
          description={t('contact.description')}
        />

        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <div>
              <div className="space-y-4">
                {contacts.map(({ key, value, href, icon: Icon }) => (
                  <a
                    key={key}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noreferrer' : undefined}
                    className="group flex items-center gap-4 rounded-2xl border border-ink/5 bg-paper p-4 transition-all duration-200 hover:border-accent/30 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-accent ring-1 ring-ink/5 transition-colors duration-200 group-hover:bg-accent group-hover:text-white">
                      <Icon />
                    </span>
                    <span>
                      <span className="block text-xs font-medium uppercase tracking-[0.15em] text-muted">
                        {t(`contact.${key}Label`)}
                      </span>
                      <span className="mt-0.5 block break-all text-sm font-medium text-ink">
                        {value}
                      </span>
                    </span>
                  </a>
                ))}
              </div>

              <p className="mt-8 text-sm leading-relaxed text-muted">
                {t('contact.note')}
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-ink/5 bg-paper p-6 shadow-soft sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="nama" className="mb-2 block text-sm font-medium text-ink">
                    {t('contact.form.name')}
                  </label>
                  <input
                    id="nama"
                    name="nama"
                    type="text"
                    required
                    placeholder={t('contact.form.namePlaceholder')}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-ink">
                    {t('contact.form.email')}
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder={t('contact.form.emailPlaceholder')}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="pesan" className="mb-2 block text-sm font-medium text-ink">
                  {t('contact.form.message')}
                </label>
                <textarea
                  id="pesan"
                  name="pesan"
                  rows={6}
                  required
                  placeholder={t('contact.form.messagePlaceholder')}
                  className={`${inputClass} resize-none`}
                />
              </div>

              <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                >
                  {t('contact.form.submit')}
                  <SendIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
                <p className="text-xs text-muted">{t('contact.form.demoNote')}</p>
              </div>

              {sent && (
                <p
                  role="status"
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-accent/10 px-4 py-3 text-sm font-medium text-accent-dark"
                >
                  <CheckIcon className="h-4 w-4" />
                  {t('contact.form.success')}
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
