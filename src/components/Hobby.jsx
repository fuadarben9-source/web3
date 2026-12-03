import { hobbyPhotos } from '../data/portfolio.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import HobbyGallery from './HobbyGallery.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Hobby() {
  const { t } = useLanguage()
  const items = t('hobby.items')

  return (
    <section id="hobby" className="bg-white py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          number="03"
          label={t('hobby.label')}
          title={t('hobby.heading')}
          description={t('hobby.description')}
        />

        <div className="grid gap-6 lg:grid-cols-12 lg:gap-7">
          <Reveal className="h-full lg:col-span-7">
            <HobbyGallery photos={hobbyPhotos} />
          </Reveal>

          <Reveal delay={120} className="h-full lg:col-span-5">
            <div className="flex h-full flex-col gap-4">
              {items.map((item, index) => (
                <article
                  key={item.title}
                  className="group relative flex min-h-[160px] flex-1 flex-col justify-center overflow-hidden rounded-2xl border border-ink/5 bg-paper p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/30 hover:bg-white hover:shadow-soft sm:min-h-[180px] sm:p-6"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-1 -top-5 select-none font-display text-7xl font-semibold leading-none text-accent/[0.06] transition-colors duration-300 group-hover:text-accent/10"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <div className="relative flex items-start gap-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-sm font-semibold text-accent shadow-sm ring-1 ring-ink/5">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-ink sm:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
