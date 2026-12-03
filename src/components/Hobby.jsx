import { hobbyPhotos } from '../data/portfolio.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import HobbyGallery from './HobbyGallery.jsx'
import HobbyHighlights from './HobbyHighlights.jsx'
import TikTokPosts from './TikTokPosts.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Hobby() {
  const { t } = useLanguage()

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
            <HobbyHighlights />
          </Reveal>
        </div>

        <Reveal delay={180} className="mt-6">
          <TikTokPosts />
        </Reveal>
      </div>
    </section>
  )
}
