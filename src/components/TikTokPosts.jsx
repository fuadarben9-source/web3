import { personal, tiktokPosts } from '../data/portfolio.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { ArrowUpRight, PlayIcon, TiktokIcon } from './icons.jsx'

function formatViews(value) {
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`
  if (value >= 1000) return `${(value / 1000).toFixed(1)}K`
  return String(value)
}

/**
 * Kumpulan cover video TikTok @fuad6175.
 * Setiap kartu membuka video aslinya di TikTok.
 */
export default function TikTokPosts() {
  const { t } = useLanguage()

  return (
    <div className="rounded-2xl border border-ink/5 bg-paper p-4 sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ink text-white shadow-sm">
            <TiktokIcon className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              {t('hobby.tiktokLabel')}
            </p>
            <p className="truncate text-sm font-semibold text-ink">@fuad6175</p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <p className="text-xs text-muted">{t('hobby.tiktokHint')}</p>
          <a
            href={personal.tiktok}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex shrink-0 items-center gap-1 rounded-full border border-ink/10 bg-white px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            {t('hobby.tiktokAll')}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      <ul className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-5">
        {tiktokPosts.map((post) => (
          <li key={post.url}>
            <a
              href={post.url}
              target="_blank"
              rel="noreferrer noopener"
              title={`${post.title} — ${t('hobby.tiktokOpen')}`}
              className="group relative block aspect-[9/16] overflow-hidden rounded-xl bg-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              <img
                src={post.cover}
                alt={post.title}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/0"
              />
              <span className="absolute left-2 top-2 grid h-7 w-7 place-items-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-colors duration-300 group-hover:bg-white/30">
                <PlayIcon className="h-3.5 w-3.5" />
              </span>
              <span className="absolute inset-x-2 bottom-2 text-left">
                <span className="block truncate text-[11px] font-semibold leading-tight text-white sm:text-xs">
                  {post.title}
                </span>
                <span className="mt-0.5 block text-[10px] text-white/70">
                  {formatViews(post.views)} {t('hobby.tiktokViews')}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
