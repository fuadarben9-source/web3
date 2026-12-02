import { useLanguage } from '../i18n/LanguageContext.jsx'
import { useSpeech } from '../speech/SpeechContext.jsx'
import { SpeakerIcon } from './icons.jsx'

/** Tombol kecil untuk melafalkan satu teks. */
export default function SpeakerButton({ text, lang, itemKey, className = '' }) {
  const { t } = useLanguage()
  const { supported, speak, speakingKey } = useSpeech()

  if (!supported || !text) return null

  const active = speakingKey === itemKey

  return (
    <button
      type="button"
      onClick={(event) => {
        event.stopPropagation()
        speak(text, lang, itemKey)
      }}
      aria-label={`${t('materiPage.listen')}: ${text}`}
      title={t('materiPage.listen')}
      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
        active
          ? 'border-accent bg-accent text-white'
          : 'border-ink/10 bg-white text-muted hover:border-accent/40 hover:text-accent'
      } ${className}`}
    >
      <SpeakerIcon className={`h-4 w-4 ${active ? 'animate-pulse' : ''}`} />
    </button>
  )
}
