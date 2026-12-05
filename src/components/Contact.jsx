import { useState } from 'react'
import { location, personal } from '../data/portfolio.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import {
  ArrowUpRight,
  CheckIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
  SendIcon,
  TiktokIcon,
} from './icons.jsx'

const inputClass =
  'w-full rounded-xl border border-ink/10 bg-paper px-4 py-3.5 text-sm text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-accent focus:ring-2 focus:ring-accent/15'

// Access key Web3Forms — aman dipublikasikan, berfungsi sebagai alias email tujuan.
const WEB3FORMS_ACCESS_KEY = '6a742fdb-63f2-4a4d-a5f0-524a43f4456e'

// Peta lokasi memakai OpenStreetMap (gratis, tanpa API key).
// bbox = area yang ditampilkan: ±0.008° bujur dan ±0.004° lintang di sekitar titik.
const { lat, lng } = location
const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${(lng - 0.008).toFixed(5)}%2C${(lat - 0.004).toFixed(5)}%2C${(lng + 0.008).toFixed(5)}%2C${(lat + 0.004).toFixed(5)}&layer=mapnik&marker=${lat}%2C${lng}`
const mapsLink = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`

export default function Contact() {
  const { t } = useLanguage()
  const [status, setStatus] = useState('idle')

  // Kirim sungguhan lewat Web3Forms, tanpa backend.
  const handleSubmit = async (event) => {
    event.preventDefault()
    if (status === 'submitting') return

    const form = event.currentTarget
    const formData = new FormData(form)
    const isBot = formData.get('botcheck') === 'on'

    setStatus('submitting')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: formData.get('nama'),
          email: formData.get('email'),
          message: formData.get('pesan'),
          replyto: formData.get('email'),
          subject: `Pesan baru dari portofolio — ${formData.get('nama')}`,
          from_name: 'Portofolio AFU',
          ...(isBot ? { botcheck: true } : {}),
        }),
      })

      if (!response.ok) throw new Error(`HTTP ${response.status}`)

      const result = await response.json()
      if (!result.success) {
        throw new Error(result.message || 'Gagal mengirim pesan')
      }

      form.reset()
      setStatus('success')
    } catch (error) {
      console.error('Gagal mengirim pesan:', error)
      setStatus('error')
    }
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
    {
      key: 'tiktok',
      value: t('contact.tiktokValue'),
      href: personal.tiktok,
      icon: TiktokIcon,
    },
  ]

  return (
    <section id="kontak" className="bg-white py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          number="05"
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
                    rel={href.startsWith('http') ? 'noreferrer noopener' : undefined}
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
              aria-busy={status === 'submitting'}
              className="rounded-2xl border border-ink/5 bg-paper p-6 shadow-soft sm:p-8"
            >
              {/* Honeypot anti-spam: manusia tidak melihat maupun mengisi ini. */}
              <input
                type="checkbox"
                name="botcheck"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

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
                  disabled={status === 'submitting'}
                  className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60"
                >
                  {status === 'submitting'
                    ? t('contact.form.sending')
                    : t('contact.form.submit')}
                  <SendIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
                <p className="text-xs text-muted">{t('contact.form.deliveryNote')}</p>
              </div>

              {status === 'success' && (
                <p
                  role="status"
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-accent/10 px-4 py-3 text-sm font-medium text-accent-dark"
                >
                  <CheckIcon className="h-4 w-4" />
                  {t('contact.form.success')}
                </p>
              )}

              {status === 'error' && (
                <p
                  role="alert"
                  className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700 ring-1 ring-red-200"
                >
                  {t('contact.form.error')}{' '}
                  <a
                    href={`mailto:${personal.email}`}
                    className="underline underline-offset-2"
                  >
                    {personal.email}
                  </a>
                </p>
              )}
            </form>
          </Reveal>
        </div>

        {/* Peta lokasi — koordinat diambil dari `location` di src/data/portfolio.js */}
        <Reveal delay={160}>
          <div className="mt-12 overflow-hidden rounded-2xl border border-ink/5 bg-paper shadow-soft lg:mt-16">
            <div className="flex flex-col gap-4 border-b border-ink/5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-accent ring-1 ring-ink/5">
                  <MapPinIcon />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.15em] text-muted">
                    {t('contact.mapLabel')}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-ink">
                    {t('about.location')}
                  </p>
                </div>
              </div>
              <a
                href={mapsLink}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 self-start rounded-full border border-ink/10 px-4 py-2 text-xs font-semibold text-ink transition-colors duration-200 hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:self-auto"
              >
                {t('contact.mapOpen')}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
            <iframe
              title={`${t('contact.mapLabel')} — ${t('about.location')}`}
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-72 w-full border-0 sm:h-80"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
