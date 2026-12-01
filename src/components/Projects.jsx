import { projects } from '../data/portfolio.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import ProjectCard from './ProjectCard.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Projects() {
  const { t } = useLanguage()

  return (
    <section id="proyek" className="bg-paper py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          number="02"
          label={t('projects.label')}
          title={t('projects.heading')}
          description={t('projects.description')}
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 100} className="h-full">
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
