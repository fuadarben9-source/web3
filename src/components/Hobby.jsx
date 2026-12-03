import { useRef, useState } from 'react'
import { hobbyHighlights, hobbyPhotos, tiktokPosts } from '../data/portfolio.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import HobbyCard from './HobbyCard.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import { ArrowRight } from './icons.jsx'

function formatViews(value) {
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`
  if (value >= 1000) return `${(value / 1000).toFixed(1)}K`
  return String(value)
}

export default function Hobby() {
  const { t } = useLanguage()
  const scrollerRef = useRef(null)
  const [activeFilter, setActiveFilter] = useState('all')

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

  const filters = [
    { key: 'all', label: t('hobby.filterAll') },
    { key: 'photo', label: t('hobby.filterPhoto') },
    { key: 'instagram', label: 'Instagram' },
    { key: 'tiktok', label: 'TikTok' },
  ]

  const countFor = (key) =>
    key === 'all' ? items.length : items.filter((item) => item.source === key).length

  const visibleItems =
    activeFilter === 'all'
      ? items
      : items.filter((item) => item.source === activeFilter)

  const changeFilter = (key) => {
    setActiveFilter(key)
    scrollerRef.current?.scrollTo({ left: 0, behavior: 'smooth' })
  }

  const scrollByCard = (direction) => {
    const scroller = scrollerRef.current
    if (!scroller) return
    const amount = Math.max(scroller.clientWidth * 0.8, 240)
    scroller.scrollBy({ left: direction * amount, behavior: 'smooth' })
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

        <div
          role="group"
          aria-label={t('hobby.filterLabel')}
          className="mb-5 flex flex-wrap items-center gap-2"
        >
          {filters.map((filter) => (
            <button
              key={filter.key}
              type="button"
              aria-pressed={activeFilter === filter.key}
              onClick={() => changeFilter(filter.key)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${
                activeFilter === filter.key
                  ? 'border-ink bg-ink text-white'
                  : 'border-ink/10 bg-white text-muted hover:border-accent/40 hover:text-ink'
              }`}
            >
              {filter.label}
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${
                  activeFilter === filter.key
                    ? 'bg-white/15 text-white'
                    : 'bg-ink/5 text-muted'
                }`}
              >
                {countFor(filter.key)}
              </span>
            </button>
          ))}
        </div>

        <div className="mb-4 flex items-center justify-between gap-4">
          <p className="text-sm text-muted">{t('hobby.scrollHint')}</p>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label={t('hobby.prevPhoto')}
              className="grid h-9 w-9 place-items-center rounded-full border border-ink/10 bg-white text-ink transition-all duration-200 hover:-translate-x-0.5 hover:border-accent/40 hover:text-accent active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              <ArrowRight className="rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label={t('hobby.nextPhoto')}
              className="grid h-9 w-9 place-items-center rounded-full border border-ink/10 bg-white text-ink transition-all duration-200 hover:translate-x-0.5 hover:border-accent/40 hover:text-accent active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              <ArrowRight />
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          className="scrollbar-thin grid snap-x snap-mandatory auto-cols-[78%] grid-flow-col gap-4 overflow-x-auto pb-4 sm:auto-cols-[45%] sm:gap-5 lg:auto-cols-[30%] xl:auto-cols-[23%]"
        >
          {visibleItems.map((item, index) => (
            <Reveal
              key={item.key}
              delay={Math.min(index * 70, 420)}
              className="h-full snap-start"
            >
              <HobbyCard item={item} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
