import { useEffect, useRef, useState } from 'react'
import { hobbyHighlights, personal, tiktokPosts } from '../data/portfolio.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import {
  ArrowRight,
  ArrowUpRight,
  InstagramIcon,
  MapPinIcon,
  MountainIcon,
  MusicIcon,
  PauseIcon,
  PlayIcon,
  TiktokIcon,
} from './icons.jsx'

const AUTOPLAY_MS = 4800
const SWIPE_THRESHOLD = 40

// Cover pengganti bila thumbnail asli dari Instagram tidak tersedia.
const fallbackCovers = {
  city: {
    icon: MapPinIcon,
    className: 'from-sky-400 via-blue-500 to-indigo-600',
  },
  mountain: {
    icon: MountainIcon,
    className: 'from-emerald-400 via-teal-500 to-emerald-700',
  },
  music: {
    icon: MusicIcon,
    className: 'from-fuchsia-500 via-rose-500 to-purple-600',
  },
  waterfall: {
    icon: MountainIcon,
    className: 'from-cyan-400 via-sky-500 to-blue-700',
  },
}

function formatViews(value) {
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`
  if (value >= 1000) return `${(value / 1000).toFixed(1)}K`
  return String(value)
}

// Gabungkan sorotan Instagram dan cover TikTok, berselang-seling.
function buildSlides(t) {
  const slides = []
  const max = Math.max(hobbyHighlights.length, tiktokPosts.length)

  for (let i = 0; i < max; i += 1) {
    const highlight = hobbyHighlights[i]
    if (highlight) {
      slides.push({
        ...highlight,
        source: 'instagram',
        image: highlight.image,
        meta: highlight.count,
      })
    }

    const post = tiktokPosts[i]
    if (post) {
      slides.push({
        ...post,
        source: 'tiktok',
        image: post.cover,
        meta: `${formatViews(post.views)} ${t('hobby.tiktokViews')}`,
      })
    }
  }

  return slides
}

/**
 * Slideshow gabungan foto sorotan Instagram dan cover video TikTok.
 * Autoplay berhenti saat kursor di atas panel, saat tab tidak aktif,
 * atau jika pengguna mengaktifkan "prefers-reduced-motion".
 */
export default function SocialSlider() {
  const { t } = useLanguage()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const touchStart = useRef(null)
  const swiped = useRef(false)

  const slides = buildSlides(t)
  const count = slides.length
  const autoplay = !paused && !hovered && !hidden && !reducedMotion && count > 1

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(media.matches)
    update()
    media.addEventListener?.('change', update)
    return () => media.removeEventListener?.('change', update)
  }, [])

  useEffect(() => {
    const onVisibilityChange = () => setHidden(document.hidden)
    onVisibilityChange()
    document.addEventListener('visibilitychange', onVisibilityChange)
    return () => document.removeEventListener('visibilitychange', onVisibilityChange)
  }, [])

  useEffect(() => {
    if (!autoplay) return undefined

    const timer = setTimeout(() => {
      setIndex((current) => (current + 1) % count)
    }, AUTOPLAY_MS)

    return () => clearTimeout(timer)
  }, [autoplay, index, count])

  if (count === 0) return null

  const goTo = (nextIndex) => {
    setIndex(((nextIndex % count) + count) % count)
  }

  const onTouchStart = (event) => {
    touchStart.current = event.touches[0]?.clientX ?? null
    swiped.current = false
  }

  const onTouchMove = (event) => {
    if (touchStart.current == null) return
    const delta = (event.touches[0]?.clientX ?? touchStart.current) - touchStart.current
    if (Math.abs(delta) > 10) swiped.current = true
  }

  const onTouchEnd = (event) => {
    if (touchStart.current == null) return

    const end = event.changedTouches[0]?.clientX ?? touchStart.current
    const delta = end - touchStart.current
    touchStart.current = null

    if (Math.abs(delta) < SWIPE_THRESHOLD) return
    if (delta > 0) goTo(index - 1)
    else goTo(index + 1)
  }

  // Cegah swipe ikut membuka tautan.
  const onSlideClick = (event) => {
    if (swiped.current) {
      event.preventDefault()
      swiped.current = false
    }
  }

  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-ink/5 bg-paper px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white shadow-sm">
            <InstagramIcon className="h-5 w-5" />
            <span className="absolute -bottom-1 -right-1 grid h-4 w-4 place-items-center rounded-full bg-ink text-white ring-2 ring-paper">
              <TiktokIcon className="h-2.5 w-2.5" />
            </span>
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              {t('hobby.socialLabel')}
            </p>
            <p className="truncate text-sm font-semibold text-ink">
              {t('hobby.socialHint')}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <a
            href={personal.instagram}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={t('hobby.highlightsAll')}
            className="grid h-9 w-9 place-items-center rounded-full border border-ink/10 bg-white text-ink transition-colors hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            <InstagramIcon className="h-4 w-4" />
          </a>
          <a
            href={personal.tiktok}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={t('hobby.tiktokAll')}
            className="grid h-9 w-9 place-items-center rounded-full border border-ink/10 bg-white text-ink transition-colors hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            <TiktokIcon className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={t('hobby.socialLabel')}
        className="group relative aspect-[4/5] w-full max-h-[580px] flex-1 overflow-hidden rounded-3xl bg-ink shadow-sm sm:aspect-square sm:max-h-[620px] lg:aspect-auto lg:h-[520px] lg:flex-none"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div
          className="flex h-full transition-transform duration-700 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((slide, slideIndex) => {
            const fallback = slide.icon ? fallbackCovers[slide.icon] : null
            const FallbackIcon = fallback?.icon
            const isInstagram = slide.source === 'instagram'

            return (
              <a
                key={`${slide.source}-${slide.title}`}
                href={slide.url}
                target="_blank"
                rel="noreferrer noopener"
                tabIndex={slideIndex === index ? 0 : -1}
                aria-hidden={slideIndex !== index}
                title={`${slide.title} — ${t('hobby.socialOpen')}`}
                onClick={onSlideClick}
                className="relative h-full w-full shrink-0 overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
              >
                {slide.image ? (
                  isInstagram ? (
                    <span className="absolute inset-0">
                      <img
                        src={slide.image}
                        alt=""
                        aria-hidden="true"
                        loading={slideIndex < 2 ? 'eager' : 'lazy'}
                        decoding="async"
                        draggable={false}
                        className="h-full w-full scale-110 object-cover opacity-40 blur-2xl"
                      />
                      <span className="absolute inset-0 grid place-items-center">
                        <span className="rounded-3xl bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] p-[3px] shadow-2xl">
                          <img
                            src={slide.image}
                            alt={slide.title}
                            loading={slideIndex < 2 ? 'eager' : 'lazy'}
                            decoding="async"
                            draggable={false}
                            className="h-48 w-48 rounded-[calc(1.5rem-3px)] object-cover sm:h-56 sm:w-56"
                          />
                        </span>
                      </span>
                    </span>
                  ) : (
                    <img
                      src={slide.image}
                      alt={slide.title}
                      loading={slideIndex < 2 ? 'eager' : 'lazy'}
                      decoding="async"
                      draggable={false}
                      className="h-full w-full select-none object-cover"
                    />
                  )
                ) : (
                  <span
                    className={`grid h-full w-full place-items-center bg-gradient-to-br text-white ${fallback?.className ?? 'from-ink to-ink'}`}
                  >
                    <FallbackIcon className="h-16 w-16 opacity-80" />
                  </span>
                )}

                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-ink/30"
                />

                <span className="absolute inset-x-4 top-4 flex items-start justify-between gap-3 sm:inset-x-5 sm:top-5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-ink/45 px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-white backdrop-blur-sm">
                    {isInstagram ? (
                      <InstagramIcon className="h-3.5 w-3.5" />
                    ) : (
                      <TiktokIcon className="h-3.5 w-3.5" />
                    )}
                    {isInstagram ? 'Instagram' : 'TikTok'}
                  </span>
                  {slide.meta && (
                    <span className="rounded-full bg-ink/45 px-2.5 py-1.5 text-[10px] font-semibold text-white backdrop-blur-sm">
                      {slide.meta}
                    </span>
                  )}
                </span>

                <span className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 pr-28 sm:inset-x-5 sm:bottom-5 sm:pr-32">
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold text-white sm:text-base">
                      {slide.title}
                    </span>
                    <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-white/80">
                      {t('hobby.socialOpen')}
                      <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </span>
                </span>
              </a>
            )
          })}
        </div>

        <div className="absolute bottom-4 right-4 z-10 flex items-center gap-2 sm:bottom-5 sm:right-5">
          {count > 1 && (
            <button
              type="button"
              onClick={() => setPaused((value) => !value)}
              aria-label={paused ? t('hobby.playSlideshow') : t('hobby.pauseSlideshow')}
              className="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-ink/45 text-white backdrop-blur-sm transition-colors hover:bg-ink/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {paused ? <PlayIcon /> : <PauseIcon />}
            </button>
          )}
          {count > 1 && (
            <>
              <button
                type="button"
                onClick={() => goTo(index - 1)}
                aria-label={t('hobby.prevPhoto')}
                className="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-ink/45 text-white backdrop-blur-sm transition-colors hover:bg-ink/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ArrowRight className="rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => goTo(index + 1)}
                aria-label={t('hobby.nextPhoto')}
                className="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-ink/45 text-white backdrop-blur-sm transition-colors hover:bg-ink/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ArrowRight />
              </button>
            </>
          )}
        </div>

        {/* Garis kemajuan slide */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-white/20">
          <div
            key={`${index}-${autoplay}`}
            className="h-full origin-left bg-accent"
            style={{
              animation: `hobby-progress ${AUTOPLAY_MS}ms linear forwards`,
              animationPlayState: autoplay ? 'running' : 'paused',
              opacity: autoplay ? 1 : 0.35,
            }}
          />
        </div>
      </div>
    </div>
  )
}
