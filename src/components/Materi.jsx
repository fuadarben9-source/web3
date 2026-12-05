import { useLanguage } from '../i18n/LanguageContext.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import { ArrowRight, ArrowUpRight, BookIcon, GlobeIcon, RouterIcon } from './icons.jsx'

// Ikon untuk tiap grup materi, dipilih lewat `key` di src/data/portfolio.js.
const groupIcons = {
  mikrotik: RouterIcon,
  bahasa: GlobeIcon,
  lainnya: BookIcon,
}

export default function Materi() {
  const { t } = useLanguage()
  const groups = t('materi.groups')

  return (
    <section id="materi" className="bg-paper py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          number="04"
          label={t('materi.label')}
          title={t('materi.heading')}
          description={t('materi.description')}
        />

        <div className="grid gap-6 lg:grid-cols-3 lg:gap-7">
          {groups.map((group, groupIndex) => {
            const Icon = groupIcons[group.key] ?? BookIcon

            return (
              <Reveal key={group.key} delay={groupIndex * 100} className="h-full">
                <article
                  id={`materi-${group.key}`}
                  className="group flex h-full scroll-mt-24 flex-col rounded-2xl border border-ink/5 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-soft sm:p-7"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-paper text-accent ring-1 ring-ink/5 transition-colors duration-300 group-hover:bg-accent/10">
                      <Icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-ink">
                        {group.title}
                      </h3>
                      <p className="mt-0.5 text-xs leading-snug text-muted">
                        {group.description}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-6 flex-1 divide-y divide-ink/5 border-t border-ink/5">
                    {group.items.map((item) => {
                      const isExternal = item.url?.startsWith('http')
                      const opensNewTab = isExternal || item.newTab

                      return (
                        <li key={item.title} className="py-4">
                          <div className="flex items-start justify-between gap-3">
                            {item.url ? (
                              <a
                                href={item.url}
                                target={opensNewTab ? '_blank' : undefined}
                                rel={opensNewTab ? 'noreferrer noopener' : undefined}
                                className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent"
                              >
                                {item.title}
                                {opensNewTab ? (
                                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                                ) : (
                                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5" />
                                )}
                              </a>
                            ) : (
                              <p className="text-sm font-medium text-ink">{item.title}</p>
                            )}

                            {!item.url && (
                              <span className="shrink-0 rounded-full bg-paper px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted ring-1 ring-ink/5">
                                {t('materi.soon')}
                              </span>
                            )}
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-muted">
                            {item.description}
                          </p>
                        </li>
                      )
                    })}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
