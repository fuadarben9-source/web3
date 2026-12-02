import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'

const SpeechContext = createContext(null)

/**
 * Pengucapan teks memakai Web Speech API bawaan browser.
 * Satu utterance aktif pada satu waktu, dengan voice yang disesuaikan
 * berdasarkan kode bahasa (ja-JP, zh-CN, ko-KR).
 */
export function SpeechProvider({ children }) {
  const supported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    'SpeechSynthesisUtterance' in window

  const [voices, setVoices] = useState([])
  const [speakingKey, setSpeakingKey] = useState(null)
  const timerRef = useRef(null)

  useEffect(() => {
    if (!supported) return undefined

    const synth = window.speechSynthesis
    const loadVoices = () => setVoices(synth.getVoices())
    loadVoices()
    synth.addEventListener?.('voiceschanged', loadVoices)

    return () => {
      synth.removeEventListener?.('voiceschanged', loadVoices)
      synth.cancel()
    }
  }, [supported])

  const clearKey = useCallback((key) => {
    setSpeakingKey((current) => (current === key ? null : current))
    if (timerRef.current?.key === key) {
      clearTimeout(timerRef.current.id)
      timerRef.current = null
    }
  }, [])

  const stop = useCallback(() => {
    if (!supported) return
    window.speechSynthesis.cancel()
    setSpeakingKey(null)
    if (timerRef.current) {
      clearTimeout(timerRef.current.id)
      timerRef.current = null
    }
  }, [supported])

  const speak = useCallback(
    (text, lang, key = text) => {
      if (!supported || !text) return

      stop()

      const synth = window.speechSynthesis
      const utterance = new SpeechSynthesisUtterance(text)
      const target = String(lang).toLowerCase()
      const prefix = target.split('-')[0]
      const voice =
        voices.find((item) => item.lang?.toLowerCase() === target) ||
        voices.find((item) => item.lang?.toLowerCase().startsWith(prefix)) ||
        null

      utterance.lang = lang
      utterance.rate = 0.85
      if (voice) utterance.voice = voice

      utterance.onend = () => clearKey(key)
      utterance.onerror = () => clearKey(key)

      setSpeakingKey(key)
      timerRef.current = {
        key,
        id: setTimeout(() => clearKey(key), 15000),
      }
      synth.speak(utterance)
    },
    [clearKey, stop, supported, voices],
  )

  const value = useMemo(
    () => ({ supported, speak, stop, speakingKey }),
    [speak, speakingKey, stop, supported],
  )

  return <SpeechContext.Provider value={value}>{children}</SpeechContext.Provider>
}

export function useSpeech() {
  const context = useContext(SpeechContext)
  if (!context) {
    throw new Error('useSpeech harus dipakai di dalam SpeechProvider')
  }
  return context
}
