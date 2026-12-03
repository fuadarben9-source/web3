import { useLanguage } from '../i18n/LanguageContext.jsx'
import {
  ArrowUpRight,
  InstagramIcon,
  MapPinIcon,
  MountainIcon,
  MusicIcon,
  TiktokIcon,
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

/**
 * Kartu foto Hobby dengan gaya yang sama seperti kartu proyek:
 * gambar di atas, judul dan tautan di bawah.
 */
export default function HobbyCard({ item, index }) {
  const { t } = useLanguage()
  const fallback = item.icon ? fallbackCovers[item.icon] : null
  const FallbackIcon = fallback?.icon

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink/5 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-soft">
      <div className="relative aspect-[4/3] overflow-hidden bg-ink/5">
        {item.image ? (
          item.contained ? (
            <>
              <img
                src={item.image}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                draggable={false}
                className="absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-2xl"
              />
              <span className="absolute inset-0 grid place-items-center">
                <span className="rounded-3xl bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] p-[3px] shadow-xl">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="h-32 w-32 rounded-[calc(1.5rem-3px)] object-cover sm:h-36 sm:w-36"
                  />
                </span>
              </span>
            </>
          ) : (
            <img
              src={item.image}
              alt={item.title}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          )
        ) : (
          <span
            className={`grid h-full w-full place-items-center bg-gradient-to-br text-white ${fallback?.className ?? 'from-ink to-ink'}`}
          >
            <FallbackIcon className="h-14 w-14 opacity-80" />
          </span>
        )}

        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold tracking-wide text-ink backdrop-blur">
          {item.source === 'instagram' && <InstagramIcon className="h-3.5 w-3.5" />}
          {item.source === 'tiktok' && <TiktokIcon className="h-3.5 w-3.5" />}
          {item.badge}
        </span>

        <span className="absolute right-4 top-4 rounded-full bg-ink/55 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="font-display text-lg font-semibold text-ink sm:text-xl">
          {item.title}
        </h3>
        {item.meta && (
          <p className="mt-3 text-sm leading-relaxed text-muted">{item.meta}</p>
        )}

        <div className="mt-auto flex items-center gap-6 border-t border-ink/5 pt-5">
          <a
            href={item.url}
            target="_blank"
            rel="noreferrer noopener"
            className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {item.cta}
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
          </a>
        </div>
      </div>
    </article>
  )
}
