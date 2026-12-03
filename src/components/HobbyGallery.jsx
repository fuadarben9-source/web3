import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { ArrowRight, PauseIcon, PlayIcon } from './icons.jsx'

const AUTOPLAY_MS = 4800
const SWIPE_THRESHOLD = 40

/**
 * Galeri foto aktivitas dengan slide otomatis.
 * Autoplay berhenti saat kursor di atas galeri, saat tab tidak aktif,
 * atau jika pengguna mengaktifkan "prefers-reduced-motion".
 */
export default function HobbyGallery({ photos }) {
  const { t } = useLanguage()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const touchStart = useRef(null)

  const count = photos.length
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

  return (
    <div className="flex h-full flex-col gap-3">
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={t('hobby.galleryLabel')}
        className="group relative aspect-[4/5] w-full max-h-[580px] overflow-hidden rounded-3xl bg-ink shadow-sm sm:aspect-square sm:max-h-[620px] lg:aspect-auto lg:h-[600px] lg:flex-none"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div
          className="flex h-full transition-transform duration-700 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {photos.map((src, photoIndex) => (
            <div
              key={src}
              role="group"
              aria-roledescription="slide"
              aria-label={`${photoIndex + 1} / ${count}`}
              aria-hidden={photoIndex !== index}
              className="relative h-full w-full shrink-0"
            >
              <img
                src={src}
                alt={`${t('hobby.photoAlt')} ${photoIndex + 1}`}
                loading={photoIndex === 0 ? 'eager' : 'lazy'}
                decoding="async"
                draggable={false}
                className="h-full w-full select-none object-cover"
              />
            </div>
          ))}
        </div>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-ink/25" />

        {/* Garis kemajuan slide: penuh tepat saat foto berikutnya tampil. */}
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

        <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-3 sm:inset-x-5 sm:top-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-ink/45 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-white backdrop-blur-sm">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                autoplay ? 'animate-pulse bg-accent' : 'bg-white/60'
              }`}
            />
            {t('hobby.galleryLabel')}
          </span>
          <span className="rounded-full bg-ink/45 px-3 py-1.5 text-[11px] font-semibold tabular-nums text-white backdrop-blur-sm">
            {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </span>
        </div>

        <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 sm:inset-x-5 sm:bottom-5">
          <p className="text-[11px] font-medium text-white/85 sm:text-xs">
            {t('hobby.galleryHint')}
          </p>

          <div className="flex items-center gap-2">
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
        </div>
      </div>

      <div
        className="grid gap-2"
        style={{ gridTemplateColumns: `repeat(${Math.min(count, 6)}, minmax(0, 1fr))` }}
      >
        {photos.map((src, photoIndex) => (
          <button
            key={src}
            type="button"
            onClick={() => goTo(photoIndex)}
            aria-label={`${t('hobby.photoAlt')} ${photoIndex + 1}`}
            aria-current={photoIndex === index ? 'true' : undefined}
            className={`group relative aspect-square overflow-hidden rounded-xl border-2 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-white ${
              photoIndex === index
                ? 'border-accent opacity-100'
                : 'border-transparent opacity-50 hover:opacity-90'
            }`}
          >
            <img
              src={src}
              alt=""
              loading="lazy"
              decoding="async"
              draggable={false}
              className="h-full w-full select-none object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </button>
        ))}
      </div>
    </div>
  )
}
