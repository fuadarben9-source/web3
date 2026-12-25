import { useLanguage } from '../i18n/LanguageContext.jsx'
import { useMouseMode } from '../mouse/MouseModeContext.jsx'
import { CursorIcon } from './icons.jsx'

export default function MouseModeToggle({ className = '', showLabel = false }) {
  const { t } = useLanguage()
  const { enabled, supported, toggle } = useMouseMode()

  if (!supported) return null

  const label = enabled ? t('nav.cursorOn') : t('nav.cursorOff')

  return (
    <button
      type="button"
      onClick={toggle}
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${
        enabled
          ? 'border-accent/30 bg-accent/10 text-accent'
          : 'border-ink/10 bg-white text-muted hover:border-accent/30 hover:text-ink'
      } ${className}`}
      aria-pressed={enabled}
      aria-label={label}
      title={label}
    >
      <CursorIcon className="h-4 w-4" />
      <span className={showLabel ? 'inline' : 'hidden sm:inline'}>{t('nav.cursor')}</span>
      <span
        className={`h-1.5 w-1.5 rounded-full ${enabled ? 'bg-accent' : 'bg-ink/25'}`}
        aria-hidden="true"
      />
    </button>
  )
}
