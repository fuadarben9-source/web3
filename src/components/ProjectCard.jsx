import { useLanguage } from '../i18n/LanguageContext.jsx'
import { ArrowUpRight } from './icons.jsx'

function isRealUrl(url) {
  if (!url) return false
  return !/example\.com|username-placeholder|yourname/i.test(url)
}

export default function ProjectCard({ project, index }) {
  const { t, pick } = useLanguage()
  const demoUrl = isRealUrl(project.demo) ? project.demo : ''
  const sourceUrl = isRealUrl(project.source) ? project.source : ''

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink/5 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-soft">
      <div className="relative aspect-[4/3] overflow-hidden bg-ink/5">
        <img
          src={project.image}
          alt={`${t('projects.imageAltPrefix')} ${pick(project.title)}`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold tracking-wide text-ink backdrop-blur">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="font-display text-lg font-semibold text-ink sm:text-xl">
          {pick(project.title)}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
          {pick(project.description)}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-paper px-2.5 py-1 text-xs font-medium text-muted ring-1 ring-ink/5"
            >
              {tech}
            </span>
          ))}
        </div>

        {(demoUrl || sourceUrl) && (
          <div className="mt-6 flex items-center gap-6 border-t border-ink/5 pt-5">
            {demoUrl && (
              <a
                href={demoUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {t('projects.demo')}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              </a>
            )}
            {sourceUrl && (
              <a
                href={sourceUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {t('projects.source')}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
