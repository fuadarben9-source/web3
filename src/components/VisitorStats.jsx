import { useEffect, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { EyeIcon, MapPinIcon } from './icons.jsx'

// Penghitung kunjungan gratis (pengganti CountAPI) dan geolokasi berbasis IP.
const COUNTER_BASE = 'https://abacus.jasoncameron.dev'
const COUNTER_NAMESPACE = 'fuadarben-portfolio'
const COUNTER_KEY = 'visits'
const GEO_URL = 'https://ipinfo.io/json'

// Satu kunjungan dihitung sekali per sesi browser, bukan setiap refresh.
const SESSION_KEY = 'portfolio-visit-counted'

const dateLocales = {
  id: 'id-ID',
  en: 'en-US',
  ja: 'ja-JP',
  zh: 'zh-CN',
  jv: 'jv-ID',
}

function formatCount(value, locale) {
  return new Intl.NumberFormat(dateLocales[locale] ?? 'id-ID').format(value)
}

// Ubah kode negara (mis. "ID") menjadi emoji bendera.
function flagFromCountry(code) {
  if (!code || code.length !== 2) return ''
  return code.replace(/./g, (char) =>
    String.fromCodePoint(127397 + char.charCodeAt(0)),
  )
}

function countryName(code, locale) {
  if (!code) return ''
  try {
    return (
      new Intl.DisplayNames([dateLocales[locale] ?? 'id-ID'], {
        type: 'region',
      }).of(code) ?? code
    )
  } catch {
    return code
  }
}

function placeLabel(geo, locale) {
  const city = geo.city || geo.region
  const country = countryName(geo.country, locale)
  return [city, country].filter(Boolean).join(', ')
}

function hasCountedVisit() {
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === '1'
  } catch {
    return false
  }
}

function markVisitCounted() {
  try {
    window.sessionStorage.setItem(SESSION_KEY, '1')
  } catch {
    // Penyimpanan bisa diblokir; kunjungan tetap dihitung sekali di memori.
  }
}

function clearCountedVisit() {
  try {
    window.sessionStorage.removeItem(SESSION_KEY)
  } catch {
    // Abaikan bila sessionStorage tidak tersedia.
  }
}

async function requestCounter(action, signal) {
  const response = await fetch(
    `${COUNTER_BASE}/${action}/${COUNTER_NAMESPACE}/${COUNTER_KEY}`,
    { signal, cache: 'no-store' },
  )
  if (!response.ok) throw new Error(`Counter ${response.status}`)

  const data = await response.json()
  if (typeof data?.value !== 'number') throw new Error('Counter tidak valid')
  return data.value
}

/**
 * Statistik ringan di footer:
 * - jumlah kunjungan situs (dihitung sekali per sesi),
 * - perkiraan lokasi pengunjung dari alamat IP.
 * Jika layanan eksternal gagal, chip terkait disembunyikan tanpa
 * mengganggu tampilan footer.
 */
export default function VisitorStats() {
  const { t, locale } = useLanguage()
  const [visits, setVisits] = useState(null)
  const [displayVisits, setDisplayVisits] = useState(0)
  const [geo, setGeo] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    let active = true

    const loadVisits = async () => {
      const counted = hasCountedVisit()
      let value = null

      if (!counted) {
        markVisitCounted()
        try {
          value = await requestCounter('hit', controller.signal)
        } catch (error) {
          if (error.name === 'AbortError') return
          // Biarkan percobaan berikutnya menghitung ulang.
          clearCountedVisit()
        }
      }

      if (value == null) {
        try {
          value = await requestCounter('get', controller.signal)
        } catch (error) {
          if (error.name === 'AbortError') return
        }
      }

      if (active && value != null) setVisits(value)
    }

    const loadGeo = async () => {
      try {
        const response = await fetch(GEO_URL, {
          signal: controller.signal,
          cache: 'no-store',
        })
        if (!response.ok) return

        const data = await response.json()
        if (active && data?.country) setGeo(data)
      } catch (error) {
        // Lokasi tidak ditampilkan bila layanan tidak tersedia.
      }
    }

    loadVisits()
    loadGeo()

    return () => {
      active = false
      controller.abort()
    }
  }, [])

  // Hitung naik perlahan saat angka kunjungan pertama kali dimuat.
  useEffect(() => {
    if (visits == null) return undefined

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || visits <= 0) {
      setDisplayVisits(visits)
      return undefined
    }

    let frame = 0
    const duration = 900
    const start = performance.now()

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - (1 - progress) ** 3
      setDisplayVisits(Math.round(visits * eased))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [visits])

  const place = geo ? placeLabel(geo, locale) : ''
  const flag = geo?.country ? flagFromCountry(geo.country) : ''

  if (visits == null && !place) return null

  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5">
      {visits != null && (
        <span className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/70">
          <EyeIcon className="h-3.5 w-3.5 text-accent" />
          <span>
            <span className="font-semibold tabular-nums text-white">
              {formatCount(displayVisits, locale)}
            </span>{' '}
            {t('footer.visits')}
          </span>
        </span>
      )}

      {place && (
        <span
          title={`${t('footer.location')} ${place}`}
          className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/70"
        >
          <MapPinIcon className="h-3.5 w-3.5 text-accent" />
          <span>
            {t('footer.location').replace(
              '{place}',
              `${flag ? `${flag} ` : ''}${place}`,
            )}
          </span>
        </span>
      )}
    </div>
  )
}
