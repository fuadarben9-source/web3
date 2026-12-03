import { hobbyHighlights, personal } from '../data/portfolio.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import {
  ArrowUpRight,
  InstagramIcon,
  MapPinIcon,
  MountainIcon,
  MusicIcon,
} from './icons.jsx'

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

function HighlightCover({ item }) {
  const fallback = item.icon ? fallbackCovers[item.icon] : null
  const FallbackIcon = fallback?.icon

  return (
    <span className="relative inline-flex rounded-full bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] p-[2px] transition-transform duration-300 group-hover:scale-105">
      <span className="block rounded-full bg-white p-[2px]">
        {item.image ? (
          <img
            src={item.image}
            alt=""
            loading="lazy"
            decoding="async"
            draggable={false}
            className="h-10 w-10 rounded-full object-cover"
          />
        ) : (
          <span
            className={`grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br text-white ${fallback?.className ?? 'from-ink to-ink'}`}
          >
            <FallbackIcon className="h-5 w-5" />
          </span>
        )}
      </span>
      {item.count && (
        <span className="absolute -bottom-0.5 -right-1.5 rounded-full border-2 border-paper bg-accent px-1 text-[8px] font-bold leading-3 text-white">
          {item.count}
        </span>
      )}
    </span>
  )
}

/**
 * Padanan "sorotan" (highlights) Instagram untuk section Hobby.
 * Setiap kartu membuka sorotan asli di Instagram.
 */
export default function HobbyHighlights() {
  const { t } = useLanguage()

  return (
    <div className="flex h-full flex-col gap-4 lg:h-[600px]">
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-ink/5 bg-paper px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white shadow-sm">
            <InstagramIcon className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              {t('hobby.highlightsLabel')}
            </p>
            <p className="truncate text-sm font-semibold text-ink">@fuadarben</p>
          </div>
        </div>
        <a
          href={personal.instagram}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={t('hobby.highlightsAll')}
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-ink/10 bg-white text-ink transition-colors hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
        >
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>

      <div className="grid flex-1 auto-rows-fr grid-cols-2 gap-2.5 sm:gap-3">
        {hobbyHighlights.map((item) => (
          <a
            key={item.title}
            href={item.url}
            target="_blank"
            rel="noreferrer noopener"
            title={`${item.title} — ${t('hobby.highlightsOpen')}`}
            className="group relative flex flex-col items-center justify-center gap-1 overflow-hidden rounded-2xl border border-ink/5 bg-paper px-2 py-1.5 text-center transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/30 hover:bg-white hover:shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            <HighlightCover item={item} />
            <span className="w-full truncate text-[12px] font-semibold leading-tight text-ink sm:text-[13px]">
              {item.title}
            </span>
          </a>
        ))}
      </div>

      <p className="text-center text-[11px] leading-relaxed text-muted">
        {t('hobby.highlightsHint')}{' '}
        <a
          href={personal.instagram}
          target="_blank"
          rel="noreferrer noopener"
          className="font-semibold text-accent transition-colors hover:text-accent-dark"
        >
          {t('hobby.highlightsAll')}
        </a>
      </p>
    </div>
  )
}
