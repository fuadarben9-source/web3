import { useEffect, useMemo, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { ClockIcon } from './icons.jsx'

// Locale Intl untuk setiap bahasa di situs.
const dateLocales = {
  id: 'id-ID',
  en: 'en-US',
  ja: 'ja-JP',
  zh: 'zh-CN',
}

// Jam ditampilkan dalam Waktu Indonesia Barat (WIB).
const TIME_ZONE = 'Asia/Jakarta'

function formatClock(now, locale) {
  const intlLocale = dateLocales[locale] ?? 'id-ID'

  const time = new Intl.DateTimeFormat(intlLocale, {
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
    timeZone: TIME_ZONE,
  }).format(now)

  const date = new Intl.DateTimeFormat(intlLocale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: TIME_ZONE,
  }).format(now)

  const label = new Intl.DateTimeFormat(intlLocale, {
    dateStyle: 'full',
    timeStyle: 'short',
    timeZone: TIME_ZONE,
  }).format(now)

  return { time, date, label }
}

/**
 * Jam, tanggal, dan tahun berjalan (WIB).
 * variant="navbar" tampil ringkas dua baris di kanan navbar,
 * variant="inline" tampil satu baris di menu mobile.
 */
export default function Clock({ className = '', variant = 'navbar' }) {
  const { locale, t } = useLanguage()
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const { time, date, label } = useMemo(
    () => formatClock(now, locale),
    [now, locale],
  )

  if (variant === 'inline') {
    return (
      <time
        dateTime={now.toISOString()}
        title={label}
        aria-label={`${t('nav.clock')}: ${label}`}
        className={`flex items-center gap-2 rounded-full border border-ink/10 bg-white/70 px-3 py-1.5 text-xs text-ink ${className}`}
      >
        <ClockIcon className="h-4 w-4 shrink-0 text-accent" />
        <span className="font-mono font-semibold tabular-nums">{time}</span>
        <span className="text-[10px] font-medium text-muted">WIB</span>
        <span aria-hidden="true" className="text-muted">
          ·
        </span>
        <span className="font-medium text-muted">{date}</span>
      </time>
    )
  }

  return (
    <time
      dateTime={now.toISOString()}
      title={label}
      aria-label={`${t('nav.clock')}: ${label}`}
      className={`hidden items-center gap-2 rounded-full border border-ink/10 bg-white/70 px-3 py-1.5 lg:flex ${className}`}
    >
      <ClockIcon className="h-4 w-4 shrink-0 text-accent" />
      <span className="flex flex-col leading-none">
        <span className="font-mono text-[11px] font-semibold tabular-nums text-ink">
          {time} <span className="font-sans text-[9px] font-medium text-muted">WIB</span>
        </span>
        <span className="mt-1 text-[10px] font-medium leading-none text-muted">
          {date}
        </span>
      </span>
    </time>
  )
}
