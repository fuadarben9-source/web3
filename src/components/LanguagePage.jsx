import { languagePages } from '../data/portfolio.js'
import { speechLangBySlug } from '../data/languageMaterials.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import LanguageMaterial from './LanguageMaterial.jsx'
import Reveal from './Reveal.jsx'
import SpeakerButton from './SpeakerButton.jsx'
import { ArrowRight, ArrowUpRight, CheckIcon } from './icons.jsx'

/** Halaman materi untuk satu bahasa (Jepang / Mandarin / Korea). */
export default function LanguagePage({ page }) {
  const { t, pick } = useLanguage()
  const speechLang = speechLangBySlug[page.slug] ?? 'en-US'

  return (
    <>
      <section className="relative overflow-hidden bg-paper pb-16 pt-32 sm:pb-20 sm:pt-40">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-6 top-20 select-none font-display text-[11rem] font-semibold leading-none text-ink/[0.04] sm:right-10 sm:top-24 sm:text-[17rem]"
        >
          {page.glyph}
        </span>

        <div className="container-page relative">
          <a
            href="#materi"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <ArrowRight className="h-4 w-4 rotate-180" />
            {t('materiPage.back')}
          </a>

          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            {t('materiPage.breadcrumb')}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <h1 className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
              {pick(page.title)}
            </h1>
            <span className="rounded-full border border-ink/10 bg-white px-3 py-1 text-xs font-semibold text-muted">
              {page.badge}
            </span>
          </div>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {pick(page.intro)}
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-page grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <Reveal className="min-w-0">
            <div className="rounded-2xl border border-ink/5 bg-paper p-6 sm:p-8">
              <h2 className="font-display text-xl font-semibold text-ink">
                {t('materiPage.topicsTitle')}
              </h2>
              <ul className="mt-5 space-y-3">
                {pick(page.topics).map((topic, index) => (
                  <li key={topic} className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white text-xs font-semibold text-accent ring-1 ring-ink/5">
                      {index + 1}
                    </span>
                    <span className="text-sm leading-relaxed text-ink">{topic}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal className="min-w-0" delay={100}>
            <div className="overflow-hidden rounded-2xl border border-ink/5 bg-white shadow-sm">
              <div className="border-b border-ink/5 p-6 sm:px-8">
                <h2 className="font-display text-xl font-semibold text-ink">
                  {t('materiPage.phrasesTitle')}
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-ink/5 text-xs uppercase tracking-wide text-muted">
                      <th className="whitespace-nowrap px-6 py-3 font-medium sm:px-8">
                        {t('materiPage.phraseLabel')}
                      </th>
                      <th className="whitespace-nowrap px-6 py-3 font-medium">
                        {t('materiPage.readingLabel')}
                      </th>
                      <th className="whitespace-nowrap px-6 py-3 font-medium sm:px-8">
                        {t('materiPage.meaningLabel')}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ink/5">
                    {page.phrases.map((phrase) => (
                      <tr key={phrase.text} className="align-top">
                        <td className="whitespace-nowrap px-6 py-4 text-base font-medium text-ink sm:px-8">
                          <span className="inline-flex items-center gap-2">
                            <SpeakerButton
                              text={phrase.text}
                              lang={speechLang}
                              itemKey={`quick-${phrase.text}`}
                            />
                            {phrase.text}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-6 py-4 text-muted">
                          {phrase.reading}
                        </td>
                        <td className="px-6 py-4 text-muted sm:px-8">
                          {pick(phrase.meaning)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <LanguageMaterial page={page} />

      <section className="bg-white py-16 sm:py-20">
        <div className="container-page grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <div>
              <h2 className="font-display text-xl font-semibold text-ink">
                {t('materiPage.tipsTitle')}
              </h2>
              <ul className="mt-5 space-y-3">
                {t('materiPage.tips').map((tip) => (
                  <li
                    key={tip}
                    className="flex items-start gap-3 rounded-xl border border-ink/5 bg-white p-4 text-sm leading-relaxed text-muted"
                  >
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div>
              <h2 className="font-display text-xl font-semibold text-ink">
                {t('materiPage.resourcesTitle')}
              </h2>
              <ul className="mt-5 divide-y divide-ink/10 overflow-hidden rounded-2xl border border-ink/5 bg-white">
                {page.resources.map((resource) => (
                  <li key={resource.url}>
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group flex items-center justify-between gap-4 px-5 py-4 text-sm font-medium text-ink transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
                    >
                      {resource.name}
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <div className="container-page mt-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
            {t('materiPage.otherLanguages')}
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {languagePages
              .filter((other) => other.slug !== page.slug)
              .map((other) => (
                <a
                  key={other.slug}
                  href={`#/bahasa/${other.slug}`}
                  className="group inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span className="text-[10px] font-semibold tracking-wide text-accent">
                    {other.code}
                  </span>
                  {pick(other.title)}
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </a>
              ))}
          </div>
        </div>
      </section>
    </>
  )
}

/** Tampilan sederhana jika slug halaman tidak dikenal. */
export function MaterialNotFound() {
  const { t } = useLanguage()

  return (
    <section className="flex min-h-[60vh] items-center bg-paper pb-20 pt-32">
      <div className="container-page text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
          404
        </p>
        <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink">
          {t('materiPage.notFound')}
        </h1>
        <a
          href="#materi"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent"
        >
          <ArrowRight className="h-4 w-4 rotate-180" />
          {t('materiPage.back')}
        </a>
      </div>
    </section>
  )
}
