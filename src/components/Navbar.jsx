import { useEffect, useState } from 'react'
import { navItems, personal } from '../data/portfolio.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import LanguageSwitcher from './LanguageSwitcher.jsx'
import { CloseIcon, MenuIcon } from './icons.jsx'

export default function Navbar() {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('#beranda')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12)

      // Tandai menu yang sedang dilihat (scroll spy).
      const positions = navItems
        .map(({ href }) => {
          const section = document.querySelector(href)
          if (!section) return null
          return { href, top: section.getBoundingClientRect().top + window.scrollY - 140 }
        })
        .filter(Boolean)

      const current = positions.filter((item) => window.scrollY >= item.top).pop()
      setActive(current?.href ?? '#beranda')
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'border-b border-ink/5 bg-paper/90 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav
        className="container-page flex h-20 items-center justify-between"
        aria-label={t('nav.main')}
      >
        <a
          href="#beranda"
          onClick={() => setOpen(false)}
          className="group flex items-center gap-3 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <span className="grid h-9 w-9 place-items-center rounded-full bg-ink font-display text-xs font-semibold text-white transition-transform duration-300 group-hover:-rotate-6">
            {personal.initials}
          </span>
          <span className="font-display text-sm font-semibold tracking-tight text-ink sm:text-base">
            {personal.name}
          </span>
        </a>

        {/* Menu desktop */}
        <ul className="hidden items-center gap-7 md:flex lg:gap-9">
          {navItems.map(({ key, href }) => (
            <li key={href}>
              <a
                href={href}
                className={`relative py-2 text-sm font-medium transition-colors duration-200 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  active === href ? 'text-ink' : 'text-muted'
                }`}
              >
                {t(`nav.${key}`)}
                <span
                  className={`absolute -bottom-0.5 left-0 h-px w-full origin-left bg-accent transition-transform duration-300 ${
                    active === href ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <LanguageSwitcher />
          <a
            href="#kontak"
            className="hidden rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-accent lg:inline-block"
          >
            {t('nav.talk')}
          </a>
        </div>

        {/* Tombol menu mobile */}
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="grid h-10 w-10 place-items-center rounded-full border border-ink/10 text-ink transition-colors hover:bg-ink/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? t('nav.closeMenu') : t('nav.openMenu')}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </nav>

      {/* Menu mobile */}
      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-ink/5 bg-paper/95 backdrop-blur-md transition-all duration-300 md:hidden ${
          open ? 'max-h-96 opacity-100' : 'max-h-0 border-t-transparent opacity-0'
        }`}
      >
        <ul className="container-page flex flex-col py-3">
          {navItems.map(({ key, href }) => (
            <li key={href}>
              <a
                href={href}
                onClick={() => setOpen(false)}
                className={`block border-b border-ink/5 py-3 text-sm font-medium last:border-0 ${
                  active === href ? 'text-accent' : 'text-ink'
                }`}
              >
                {t(`nav.${key}`)}
              </a>
            </li>
          ))}
        </ul>
        <div className="container-page border-t border-ink/5 py-4">
          <LanguageSwitcher variant="inline" />
        </div>
      </div>
    </header>
  )
}
