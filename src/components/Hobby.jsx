import { hobbyHighlights, hobbyPhotos, tiktokPosts } from '../data/portfolio.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import HobbyCard from './HobbyCard.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

function formatViews(value) {
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`
  if (value >= 1000) return `${(value / 1000).toFixed(1)}K`
  return String(value)
}

export default function Hobby() {
  const { t } = useLanguage()

  const items = hobbyPhotos.map((src, index) => ({
    key: src,
    title: `${t('hobby.photoTitle')} ${index + 1}`,
    image: src,
    meta: t('hobby.photoMeta'),
    badge: t('hobby.galleryLabel'),
    source: 'photo',
    url: src,
    cta: t('hobby.photoOpen'),
  }))

  // Sorotan Instagram dan cover TikTok ditampilkan berselang-seling.
  const max = Math.max(hobbyHighlights.length, tiktokPosts.length)
  for (let index = 0; index < max; index += 1) {
    const highlight = hobbyHighlights[index]
    if (highlight) {
      items.push({
        key: `ig-${highlight.url}`,
        title: highlight.title,
        image: highlight.image,
        icon: highlight.icon,
        contained: Boolean(highlight.image),
        meta: highlight.count
          ? `${t('hobby.highlightsLabel')} · ${highlight.count}`
          : t('hobby.highlightsLabel'),
        badge: 'Instagram',
        source: 'instagram',
        url: highlight.url,
        cta: t('hobby.highlightsOpen'),
      })
    }

    const post = tiktokPosts[index]
    if (post) {
      items.push({
        key: `tt-${post.url}`,
        title: post.title,
        image: post.cover,
        meta: `${formatViews(post.views)} ${t('hobby.tiktokViews')}`,
        badge: 'TikTok',
        source: 'tiktok',
        url: post.url,
        cta: t('hobby.tiktokOpen'),
      })
    }
  }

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
            <Reveal
              key={item.key}
              delay={Math.min(index * 70, 420)}
              className="h-full"
            >
              <HobbyCard item={item} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
