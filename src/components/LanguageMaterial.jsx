import { useEffect, useMemo, useState } from 'react'
import { loadLanguageMaterial, speechLangBySlug } from '../data/languageMaterials.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { useSpeech } from '../speech/SpeechContext.jsx'
import SpeakerButton from './SpeakerButton.jsx'
import { ArrowUpRight, SearchIcon, SpeakerIcon } from './icons.jsx'

const TAB_IDS = ['vocab', 'grammar', 'conversation', 'reading']

function LevelBadge({ level }) {
  const { t } = useLanguage()
  const label = level <= 2 ? t('materiPage.levelBasic') : t('materiPage.levelAdvanced')

  return (
    <span className="rounded-full bg-paper px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted ring-1 ring-ink/5">
      L{level} · {label}
    </span>
  )
}

function PanelHeading({ title, description, count, unit }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <h3 className="font-display text-lg font-semibold text-ink">{title}</h3>
        {description && (
          <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted">{description}</p>
        )}
      </div>
      {typeof count === 'number' && (
        <span className="rounded-full border border-ink/10 bg-white px-3 py-1 text-xs font-medium text-muted">
          {count}
          {unit ? ` ${unit}` : ''}
        </span>
      )}
    </div>
  )
}

function SubHeading({ title, count, className = '' }) {
  return (
    <div className={`flex flex-wrap items-center justify-between gap-2 ${className}`}>
      <h4 className="font-display text-base font-semibold text-ink">{title}</h4>
      <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-muted ring-1 ring-ink/5">
        {count}
      </span>
    </div>
  )
}

function VocabularyPanel({ material, lang }) {
  const { t } = useLanguage()
  const { supported, speak, speakingKey } = useSpeech()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState(material.categories[0]?.label ?? 'all')
  const [visible, setVisible] = useState(30)

  const normalizedQuery = query.trim().toLowerCase()

  const categoryCounts = useMemo(() => {
    const counts = {}
    for (const word of material.vocab) {
      counts[word.cat] = (counts[word.cat] ?? 0) + 1
    }
    return counts
  }, [material])

  const activeCategory = material.categories.find((item) => item.label === category)

  const filteredVocab = useMemo(() => {
    if (normalizedQuery) {
      return material.vocab.filter((word) =>
        [word.script, word.reading, word.roman, word.meaning, word.cat].some((value) =>
          value?.toLowerCase().includes(normalizedQuery),
        ),
      )
    }
    if (category === 'all') return material.vocab
    return material.vocab.filter((word) => word.cat === category)
  }, [material, normalizedQuery, category])

  useEffect(() => {
    setVisible(30)
  }, [category, normalizedQuery])

  const shownVocab = filteredVocab.slice(0, visible)
  const showCategory = category === 'all' || Boolean(normalizedQuery)

  const selectCategory = (label) => {
    setCategory(label)
    setQuery('')
  }

  return (
    <div>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <PanelHeading
          title={t('materiPage.vocabTitle')}
          description={t('materiPage.vocabDescription')}
          count={filteredVocab.length}
          unit={t('materiPage.wordUnit')}
        />

        <label className="relative block w-full lg:max-w-sm">
          <span className="sr-only">{t('materiPage.searchPlaceholder')}</span>
          <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(event) => {
              const value = event.target.value
              setQuery(value)
              if (value.trim()) setCategory('all')
            }}
            placeholder={t('materiPage.searchPlaceholder')}
            className="w-full rounded-full border border-ink/10 bg-white py-3 pl-11 pr-4 text-sm text-ink shadow-sm outline-none transition placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/20"
          />
        </label>
      </div>

      <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
        <button
          type="button"
          onClick={() => selectCategory('all')}
          aria-pressed={category === 'all'}
          className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
            category === 'all'
              ? 'border-ink bg-ink text-white'
              : 'border-ink/10 bg-white text-muted hover:border-accent/40 hover:text-accent'
          }`}
        >
          {t('materiPage.allCategories')}
          <span className="ml-2 opacity-60">{material.vocab.length}</span>
        </button>

        {material.categories.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => selectCategory(item.label)}
            aria-pressed={category === item.label}
            className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
              category === item.label
                ? 'border-ink bg-ink text-white'
                : 'border-ink/10 bg-white text-muted hover:border-accent/40 hover:text-accent'
            }`}
          >
            {item.label}
            <span className="ml-2 opacity-60">{categoryCounts[item.label] ?? 0}</span>
          </button>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
        <span>
          {normalizedQuery
            ? t('materiPage.searchResults')
            : activeCategory?.label ?? t('materiPage.allCategories')}
          {!normalizedQuery && activeCategory?.native ? ` · ${activeCategory.native}` : ''}
        </span>
        {normalizedQuery && (
          <span>
            {filteredVocab.length} {t('materiPage.wordUnit')}
          </span>
        )}
      </div>

      {filteredVocab.length === 0 ? (
        <p className="mt-6 rounded-2xl border border-dashed border-ink/15 bg-white p-8 text-center text-sm text-muted">
          {t('materiPage.noResults')}
        </p>
      ) : (
        <>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {shownVocab.map((word, index) => {
              const reading = [
                word.reading && word.reading !== word.script ? word.reading : '',
                word.roman,
              ]
                .filter(Boolean)
                .join(' · ')

              return (
                <li key={`${word.cat}-${word.script}-${index}`}>
                  <button
                    type="button"
                    onClick={() => speak(word.script, lang, `vocab-${index}`)}
                    aria-label={
                      supported ? `${t('materiPage.listen')}: ${word.script}` : undefined
                    }
                    className={`flex h-full w-full flex-col rounded-xl border p-4 text-left shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      speakingKey === `vocab-${index}`
                        ? 'border-accent bg-accent/5'
                        : 'border-ink/5 bg-white hover:border-accent/40'
                    }`}
                  >
                    <div className="flex w-full items-start justify-between gap-3">
                      <p className="text-lg font-semibold leading-snug text-ink">{word.script}</p>
                      {supported && (
                        <span
                          className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-colors ${
                            speakingKey === `vocab-${index}`
                              ? 'border-accent bg-accent text-white'
                              : 'border-ink/10 bg-paper text-muted'
                          }`}
                        >
                          <SpeakerIcon
                            className={`h-4 w-4 ${
                              speakingKey === `vocab-${index}` ? 'animate-pulse' : ''
                            }`}
                          />
                        </span>
                      )}
                    </div>
                    {reading && <p className="mt-1 text-xs text-muted">{reading}</p>}
                    <p className="mt-2 text-sm leading-relaxed text-ink">{word.meaning}</p>
                    {showCategory && (
                      <span className="mt-3 inline-flex w-fit rounded-full bg-paper px-2 py-0.5 text-[10px] font-medium text-muted">
                        {word.cat}
                      </span>
                    )}
                  </button>
                </li>
              )
            })}
          </ul>

          {visible < filteredVocab.length && (
            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() => setVisible((current) => current + 30)}
                className="rounded-full border border-ink/10 bg-white px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {t('materiPage.showMore')}
              </button>
            </div>
          )}
        </>
      )}

      <p className="mt-6 text-xs leading-relaxed text-muted">{t('materiPage.sourceNote')}</p>
    </div>
  )
}

function GrammarPanel({ material, lang }) {
  const { t } = useLanguage()

  return (
    <div>
      <PanelHeading
        title={t('materiPage.grammarTitle')}
        description={t('materiPage.grammarDescription')}
      />

      <div className="mt-8">
        <SubHeading title={t('materiPage.particlesTitle')} count={material.particles.length} />
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {material.particles.map((particle, index) => (
            <li
              key={`${particle.script}-${index}`}
              className="rounded-xl border border-ink/5 bg-white p-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-wrap items-baseline gap-2">
                  <p className="text-lg font-semibold text-ink">{particle.script}</p>
                  <p className="text-xs text-muted">{particle.roman}</p>
                </div>
                <SpeakerButton
                  text={particle.script}
                  lang={lang}
                  itemKey={`particle-${index}`}
                />
              </div>
              {particle.reading && particle.reading !== particle.script && (
                <p className="text-xs text-muted">{particle.reading}</p>
              )}
              <p className="mt-2 text-sm font-medium text-ink">{particle.function}</p>
              {particle.example && (
                <div className="mt-2 flex items-start justify-between gap-2">
                  <p className="text-sm text-muted">{particle.example}</p>
                  <SpeakerButton
                    text={particle.example}
                    lang={lang}
                    itemKey={`particle-example-${index}`}
                  />
                </div>
              )}
              {particle.exampleRoman && (
                <p className="text-xs text-muted">{particle.exampleRoman}</p>
              )}
              <p className="mt-1 text-xs text-ink/70">“{particle.exampleMeaning}”</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10">
        <SubHeading title={t('materiPage.measureTitle')} count={material.measure.length} />
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {material.measure.map((item, index) => (
            <li
              key={`${item.script}-${index}`}
              className="rounded-xl border border-ink/5 bg-white p-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-wrap items-baseline gap-2">
                  <p className="text-lg font-semibold text-ink">{item.script}</p>
                  <p className="text-xs text-muted">{item.roman}</p>
                </div>
                <SpeakerButton text={item.script} lang={lang} itemKey={`measure-${index}`} />
              </div>
              {item.reading && item.reading !== item.script && (
                <p className="text-xs text-muted">{item.reading}</p>
              )}
              <p className="mt-2 text-sm text-ink">{item.meaning}</p>
              {item.example && (
                <div className="mt-2 flex items-start justify-between gap-2">
                  <p className="text-xs text-muted">{item.example}</p>
                  <SpeakerButton
                    text={item.example}
                    lang={lang}
                    itemKey={`measure-example-${index}`}
                  />
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10">
        <SubHeading title={t('materiPage.patternsTitle')} count={material.patterns.length} />
        <ul className="mt-4 grid gap-3 lg:grid-cols-2">
          {material.patterns.map((pattern, index) => (
            <li
              key={`${pattern.level}-${pattern.name}-${index}`}
              className="rounded-xl border border-ink/5 bg-white p-4 shadow-sm"
            >
              <div className="flex flex-wrap items-center gap-2">
                <LevelBadge level={pattern.level} />
                <p className="text-sm font-semibold text-ink">{pattern.name}</p>
              </div>
              <p className="mt-2 break-words font-mono text-xs text-accent">{pattern.formula}</p>
              <div className="mt-2 flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-base leading-relaxed text-ink">{pattern.script}</p>
                  {(pattern.reading || pattern.roman) && (
                    <p className="mt-0.5 text-xs text-muted">
                      {[pattern.reading, pattern.roman].filter(Boolean).join(' · ')}
                    </p>
                  )}
                </div>
                <SpeakerButton
                  text={pattern.script}
                  lang={lang}
                  itemKey={`pattern-${index}`}
                />
              </div>
              <p className="mt-1 text-sm text-muted">{pattern.meaning}</p>
              {pattern.note && <p className="mt-1 text-xs text-muted">{pattern.note}</p>}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10">
        <SubHeading title={t('materiPage.idiomsTitle')} count={material.idioms.length} />
        <ul className="mt-4 grid gap-3 lg:grid-cols-2">
          {material.idioms.map((idiom, index) => (
            <li
              key={`${idiom.formula}-${index}`}
              className="rounded-xl border border-ink/5 bg-white p-4 shadow-sm"
            >
              <div className="flex flex-wrap items-center gap-2">
                <LevelBadge level={idiom.level} />
                <p className="text-sm font-semibold text-ink">{idiom.name}</p>
              </div>
              <div className="mt-2 flex items-start justify-between gap-2">
                <p className="text-base font-medium text-ink">{idiom.formula}</p>
                <SpeakerButton
                  text={idiom.formula}
                  lang={lang}
                  itemKey={`idiom-${index}`}
                />
              </div>
              <div className="mt-1 flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-sm text-muted">{idiom.script}</p>
                  {(idiom.reading || idiom.roman) && (
                    <p className="text-xs text-muted">
                      {[idiom.reading, idiom.roman].filter(Boolean).join(' · ')}
                    </p>
                  )}
                </div>
                <SpeakerButton
                  text={idiom.script}
                  lang={lang}
                  itemKey={`idiom-example-${index}`}
                />
              </div>
              <p className="mt-1 text-sm text-ink/80">{idiom.meaning}</p>
              {idiom.note && <p className="mt-1 text-xs text-muted">{idiom.note}</p>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function ConversationPanel({ material, lang }) {
  const { t } = useLanguage()

  return (
    <div>
      <PanelHeading
        title={t('materiPage.dialogsTitle')}
        description={t('materiPage.dialogsDescription')}
        count={material.dialogs.length}
      />

      <ul className="mt-6 space-y-4">
        {material.dialogs.map((dialog, dialogIndex) => (
          <li
            key={`${dialog.title}-${dialogIndex}`}
            className="rounded-2xl border border-ink/5 bg-white p-5 shadow-sm sm:p-6"
          >
            <div className="flex flex-wrap items-center gap-2">
              <LevelBadge level={dialog.level} />
              <h4 className="font-display text-base font-semibold text-ink">{dialog.title}</h4>
            </div>

            <div className="mt-4 space-y-3">
              {dialog.lines.map((line, lineIndex) => (
                <div key={`${line.script}-${lineIndex}`} className="flex gap-3">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-paper text-[10px] font-semibold text-accent ring-1 ring-ink/5">
                    {line.speaker || '•'}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-medium leading-relaxed text-ink">{line.script}</p>
                      <SpeakerButton
                        text={line.script}
                        lang={lang}
                        itemKey={`dialog-${dialogIndex}-${lineIndex}`}
                      />
                    </div>
                    {line.roman && <p className="text-xs text-muted">{line.roman}</p>}
                    <p className="mt-0.5 text-xs leading-relaxed text-ink/70">{line.meaning}</p>
                  </div>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-10">
        <PanelHeading
          title={t('materiPage.situationalTitle')}
          description={t('materiPage.situationalDescription')}
        />
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          {material.phrases.map((group) => (
            <section
              key={group.category}
              className="overflow-hidden rounded-2xl border border-ink/5 bg-white shadow-sm"
            >
              <h4 className="border-b border-ink/5 px-5 py-3 text-sm font-semibold text-ink">
                {group.category}
              </h4>
              <ul className="divide-y divide-ink/5">
                {group.items.map((item, index) => (
                  <li key={`${item.script}-${index}`} className="px-5 py-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-medium text-ink">{item.script}</p>
                      <div className="flex items-center gap-2">
                        {item.roman && <p className="text-xs text-muted">{item.roman}</p>}
                        <SpeakerButton
                          text={item.script}
                          lang={lang}
                          itemKey={`phrase-${group.category}-${index}`}
                        />
                      </div>
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-ink/70">{item.meaning}</p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}

function ReadingPanel({ material, lang }) {
  const { t } = useLanguage()

  return (
    <div>
      <PanelHeading
        title={t('materiPage.readingsTitle')}
        description={t('materiPage.readingsDescription')}
        count={material.reading.length}
      />

      <div className="mt-6 space-y-5">
        {material.reading.map((passage, passageIndex) => (
          <article
            key={`${passage.title}-${passageIndex}`}
            className="rounded-2xl border border-ink/5 bg-white p-5 shadow-sm sm:p-7"
          >
            <div className="flex flex-wrap items-center gap-2">
              <LevelBadge level={passage.level} />
              <h4 className="font-display text-base font-semibold text-ink">{passage.title}</h4>
            </div>

            <ol className="mt-5 space-y-4">
              {passage.sentences.map((sentence, sentenceIndex) => (
                <li key={`${sentence.script}-${sentenceIndex}`} className="flex gap-3">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-paper text-[10px] font-semibold text-muted ring-1 ring-ink/5">
                    {sentenceIndex + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-base leading-relaxed text-ink">{sentence.script}</p>
                      <SpeakerButton
                        text={sentence.script}
                        lang={lang}
                        itemKey={`reading-${passageIndex}-${sentenceIndex}`}
                      />
                    </div>
                    {sentence.roman && <p className="mt-0.5 text-xs text-muted">{sentence.roman}</p>}
                    <p className="mt-1 text-sm leading-relaxed text-ink/70">{sentence.meaning}</p>
                  </div>
                </li>
              ))}
            </ol>
          </article>
        ))}
      </div>
    </div>
  )
}

/** Penjelajah materi lengkap: kosakata, tata bahasa, percakapan, dan bacaan. */
export default function LanguageMaterial({ page }) {
  const { t } = useLanguage()
  const { supported, stop } = useSpeech()
  const [material, setMaterial] = useState(null)
  const [error, setError] = useState(false)
  const [tab, setTab] = useState('vocab')

  const speechLang = speechLangBySlug[page.slug] ?? 'en-US'

  useEffect(() => {
    stop()
    return () => stop()
  }, [page.slug, stop, tab])

  useEffect(() => {
    let active = true
    setMaterial(null)
    setError(false)
    setTab('vocab')

    loadLanguageMaterial(page.slug)
      .then((data) => {
        if (active) setMaterial(data)
      })
      .catch(() => {
        if (active) setError(true)
      })

    return () => {
      active = false
    }
  }, [page.slug])

  const tabs = t('materiPage.tabs')
  const tabCounts = material
    ? {
        vocab: material.vocab.length,
        grammar:
          material.particles.length +
          material.measure.length +
          material.patterns.length +
          material.idioms.length,
        conversation: material.dialogs.length,
        reading: material.reading.length,
      }
    : null

  return (
    <section className="bg-paper py-16 sm:py-20">
      <div className="container-page">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
              {t('materiPage.materialLabel')}
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              {t('materiPage.materialTitle')}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              {t('materiPage.materialIntro')}
            </p>
            {supported && (
              <p className="mt-3 flex items-center gap-2 text-xs text-muted">
                <SpeakerIcon className="h-3.5 w-3.5 shrink-0 text-accent" />
                {t('materiPage.speechHint')}
              </p>
            )}
          </div>

          {material && (
            <a
              href={material.repo}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {t('materiPage.sourceLabel')}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          )}
        </div>

        <div
          role="tablist"
          aria-label={t('materiPage.materialTitle')}
          className="mt-8 flex gap-1.5 overflow-x-auto rounded-2xl border border-ink/5 bg-white p-1.5 shadow-sm"
        >
          {TAB_IDS.map((id) => (
            <button
              key={id}
              type="button"
              role="tab"
              id={`material-tab-${id}`}
              aria-selected={tab === id}
              aria-controls={`material-panel-${id}`}
              onClick={() => setTab(id)}
              className={`flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                tab === id ? 'bg-ink text-white' : 'text-muted hover:text-ink'
              }`}
            >
              {tabs[id]}
              {tabCounts?.[id] ? (
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
                    tab === id ? 'bg-white/20 text-white' : 'bg-paper text-muted'
                  }`}
                >
                  {tabCounts[id]}
                </span>
              ) : null}
            </button>
          ))}
        </div>

        <div
          className="mt-7"
          role="tabpanel"
          id={`material-panel-${tab}`}
          aria-labelledby={`material-tab-${tab}`}
        >
          {error ? (
            <p className="rounded-2xl border border-dashed border-ink/15 bg-white p-8 text-center text-sm text-muted">
              {t('materiPage.loadError')}
            </p>
          ) : !material ? (
            <div>
              <p className="text-sm text-muted">{t('materiPage.loading')}</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div
                    key={index}
                    className="h-24 animate-pulse rounded-xl border border-ink/5 bg-white/70"
                  />
                ))}
              </div>
            </div>
          ) : tab === 'grammar' ? (
            <GrammarPanel material={material} lang={speechLang} />
          ) : tab === 'conversation' ? (
            <ConversationPanel material={material} lang={speechLang} />
          ) : tab === 'reading' ? (
            <ReadingPanel material={material} lang={speechLang} />
          ) : (
            <VocabularyPanel material={material} lang={speechLang} />
          )}
        </div>
      </div>
    </section>
  )
}
