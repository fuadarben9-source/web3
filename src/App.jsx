import { useEffect, useState } from 'react'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import Hero from './components/Hero.jsx'
import Hobby from './components/Hobby.jsx'
import LanguagePage, { MaterialNotFound } from './components/LanguagePage.jsx'
import Materi from './components/Materi.jsx'
import Navbar from './components/Navbar.jsx'
import Projects from './components/Projects.jsx'
import ScrollUI from './components/ScrollUI.jsx'
import { content, languagePages, personal, pick } from './data/portfolio.js'
import { useLanguage } from './i18n/LanguageContext.jsx'
import { MouseCursor } from './mouse/MouseModeContext.jsx'

function setMeta(attribute, key, value) {
  let element = document.querySelector(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', value)
}

/**
 * Router hash sederhana tanpa dependency:
 * - `#beranda`, `#kontak`, ... tetap dipakai untuk section di halaman utama.
 * - `#/bahasa/jepang` menampilkan halaman materi bahasa.
 * Format ini aman untuk hosting statis karena tidak butuh rewrite server.
 */
function useHashRoute() {
  const [hash, setHash] = useState(() =>
    typeof window === 'undefined' ? '' : window.location.hash,
  )

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const path = hash.startsWith('#/') ? hash.slice(1) : null
  return { hash, path }
}

export default function App() {
  const { locale } = useLanguage()
  const { hash, path } = useHashRoute()

  const slug = path?.match(/^\/bahasa\/([a-z-]+)\/?$/)?.[1]
  const page = slug ? languagePages.find((item) => item.slug === slug) : null
  const isPage = Boolean(path)

  // Atur metadata SEO, judul tab, posisi scroll, dan lompatan ke section.
  useEffect(() => {
    const siteMeta = content[locale].meta
    const title =
      isPage && page
        ? `${pick(page.title, locale)} — ${personal.name}`
        : siteMeta.title
    const image = `${window.location.origin}${personal.photo}`
    const url = `${window.location.origin}${window.location.pathname}`

    document.title = title
    document.documentElement.lang = locale
    setMeta('name', 'description', siteMeta.description)
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', siteMeta.description)
    setMeta('name', 'twitter:image', image)
    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:locale', siteMeta.ogLocale ?? locale)
    setMeta('property', 'og:site_name', `${personal.name} — Portofolio`)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', siteMeta.description)
    setMeta('property', 'og:image', image)

    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = url

    let schema = document.getElementById('portfolio-schema')
    if (!schema) {
      schema = document.createElement('script')
      schema.id = 'portfolio-schema'
      schema.type = 'application/ld+json'
      document.head.appendChild(schema)
    }
    schema.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: personal.name,
      jobTitle: content[locale].hero.role,
      email: `mailto:${personal.email}`,
      sameAs: [
        personal.linkedin,
        personal.github,
        personal.instagram,
        personal.tiktok,
      ],
    })

    if (isPage) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
      return undefined
    }

    const id = hash.replace(/^#/, '')
    if (!id) return undefined

    // Tunggu halaman utama selesai dirender sebelum menggulir ke section.
    const frame = requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ block: 'start' })
    })
    return () => cancelAnimationFrame(frame)
  }, [hash, isPage, locale, page])

  return (
    <>
      <Navbar activeHref={isPage ? '#materi' : undefined} />
      <MouseCursor />
      <ScrollUI />
      <main key={isPage ? `page-${hash}` : 'home'} className="animate-fade-up">
        {isPage ? (
          page ? (
            <LanguagePage page={page} />
          ) : (
            <MaterialNotFound />
          )
        ) : (
          <>
            <Hero />
            <About />
            <Projects />
            <Hobby />
            <Materi />
            <Contact />
          </>
        )}
      </main>
      <Footer />
    </>
  )
}
