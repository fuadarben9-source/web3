import { useEffect, useRef, useState } from 'react'
import { languages } from '../data/portfolio.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { CheckIcon, ChevronDownIcon, GlobeIcon } from './icons.jsx'

/**
 * Pemilih bahasa.
 * variant="dropdown" untuk navbar desktop, variant="inline" untuk menu mobile.
 */
export default function LanguageSwitcher({ variant = 'dropdown' }) {
  const { locale, setLocale, t } = useLanguage()
  const [open, setOpen] = useState(false)
  const containerRef = useRef(null)

  useEffect(() => {
    if (!open) return

    const closeOnOutsideClick = (event) => {
      if (!containerRef.current?.contains(event.target)) setOpen(false)
    }
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('pointerdown', closeOnOutsideClick)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [open])

  const current = languages.find((item) => item.code === locale) ?? languages[0]

  if (variant === 'inline') {
    return (
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium uppercase tracking-[0.15em] text-muted">
          {t('language.label')}
        </span>
        <div className="flex rounded-full border border-ink/10 bg-paper p-1">
          {languages.map((item) => (
            <button
              key={item.code}
              type="button"
              onClick={() => setLocale(item.code)}
              aria-pressed={locale === item.code}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                locale === item.code
                  ? 'bg-ink text-white'
                  : 'text-muted hover:text-ink'
              }`}
            >
              {item.short}
            </button>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t('language.open')}
        className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-white/70 px-3 py-2 text-xs font-semibold text-ink transition-colors duration-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <GlobeIcon className="h-4 w-4" />
        <span>{current.short}</span>
        <ChevronDownIcon
          className={`h-3.5 w-3.5 text-muted transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={t('language.label')}
          className="absolute right-0 top-full z-50 mt-2 w-44 rounded-xl border border-ink/10 bg-white p-1.5 shadow-soft"
        >
          {languages.map((item) => (
            <li key={item.code} role="none">
              <button
                type="button"
                role="option"
                aria-selected={locale === item.code}
                onClick={() => {
                  setLocale(item.code)
                  setOpen(false)
                }}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  locale === item.code
                    ? 'bg-paper font-semibold text-accent'
                    : 'text-muted hover:bg-paper hover:text-ink'
                }`}
              >
                <span>{item.label}</span>
                {locale === item.code && <CheckIcon className="h-4 w-4" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
