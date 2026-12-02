import { useLanguage } from '../i18n/LanguageContext.jsx'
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

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {items.map((item, index) => (
            <Reveal key={item.title} delay={index * 100} className="h-full">
              <article className="group flex h-full flex-col rounded-2xl border border-ink/5 bg-paper p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-soft sm:p-7">
                <span className="font-display text-3xl font-semibold text-accent/30 transition-colors duration-300 group-hover:text-accent/60">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-ink sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
