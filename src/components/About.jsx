import { about, personal, skillGroups } from '../data/portfolio.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import { MapPinIcon } from './icons.jsx'

export default function About() {
  const { t, pick } = useLanguage()

  return (
    <section id="tentang" className="bg-white py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          number="01"
          label={t('about.label')}
          title={t('about.heading')}
          description={t('about.description')}
        />

        <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Foto profil — ganti path-nya di src/data/portfolio.js */}
          <Reveal>
            <div className="relative mx-auto max-w-md lg:mx-0">
              <div className="absolute -bottom-4 -right-4 h-32 w-32 rounded-3xl bg-accent/10" aria-hidden="true" />
              <img
                src={personal.photo}
                alt={t('about.photoAlt')}
                loading="lazy"
                decoding="async"
                className="relative aspect-[4/5] w-full rounded-3xl object-cover shadow-soft ring-1 ring-ink/5"
              />
              <div className="absolute -left-3 bottom-8 rounded-full bg-white px-4 py-2 text-xs font-medium text-muted shadow-soft ring-1 ring-ink/5 sm:-left-6">
                <span className="inline-flex items-center gap-2">
                  <MapPinIcon className="h-4 w-4 text-accent" />
                  {t('about.location')}
                </span>
              </div>
            </div>
          </Reveal>

          <div>
            <div className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
              {t('about.paragraphs').map((paragraph, index) => (
                <Reveal key={index} delay={index * 80}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>

            {/* Angka singkat */}
            <Reveal delay={120}>
              <div className="mt-10 grid grid-cols-3 gap-4 border-y border-ink/10 py-7">
                {about.stats.map((stat) => (
                  <div key={stat.value}>
                    <p className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs leading-snug text-muted sm:text-sm">
                      {pick(stat.label)}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Skill */}
            <div className="mt-10 space-y-7">
              {skillGroups.map((group, groupIndex) => (
                <Reveal key={groupIndex} delay={groupIndex * 80}>
                  <div>
                    <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-ink">
                      {pick(group.title)}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {pick(group.items).map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-ink/10 bg-paper px-3.5 py-1.5 text-sm text-muted transition-colors duration-200 hover:border-accent/40 hover:text-accent"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
