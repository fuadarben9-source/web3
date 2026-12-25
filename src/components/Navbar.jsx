import { useEffect, useState } from 'react'
import { navItems, personal } from '../data/portfolio.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import Clock from './Clock.jsx'
import LanguageSwitcher from './LanguageSwitcher.jsx'
import MouseModeToggle from './MouseModeToggle.jsx'
import {
  ArrowUpRight,
  ChevronDownIcon,
  CloseIcon,
  MenuIcon,
} from './icons.jsx'

export default function Navbar({ activeHref }) {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('#beranda')

  useEffect(() => {
    if (activeHref) {
      setActive(activeHref)
      return
    }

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
  }, [activeHref])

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
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <Clock className="md:hidden lg:flex" />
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
        </div>

        {/* Menu desktop */}
        <ul className="hidden items-center gap-6 md:flex lg:gap-8">
          {navItems.map(({ key, href, children }) => (
            <li key={href} className="group relative">
              <a
                href={href}
                aria-haspopup={children ? 'true' : undefined}
                className={`relative flex items-center gap-1 py-2 text-sm font-medium transition-colors duration-200 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  active === href ? 'text-ink' : 'text-muted'
                }`}
              >
                {t(`nav.${key}`)}
                {children && (
                  <ChevronDownIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180" />
                )}
                <span
                  className={`absolute -bottom-0.5 left-0 h-px w-full origin-left bg-accent transition-transform duration-300 ${
                    active === href ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>

              {/* Submenu (mis. Materi → Mikrotik / Bahasa / Lain-lain) */}
              {children && (
                <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <ul className="w-44 rounded-xl border border-ink/5 bg-paper p-2 shadow-soft">
                    {children.map((child) => (
                      <li key={child.href}>
                        <a
                          href={child.href}
                          className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors duration-200 hover:bg-ink/5 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                            child.children
                              ? 'font-medium text-ink'
                              : 'text-muted'
                          }`}
                        >
                          {t(`nav.${child.key}`)}
                          {!child.children && <ArrowUpRight className="h-3.5 w-3.5" />}
                        </a>

                        {child.children && (
                          <ul className="mb-1 ml-3 border-l border-ink/10 pl-2">
                            {child.children.map((grand) => (
                              <li key={grand.href}>
                                <a
                                  href={grand.href}
                                  className="block rounded-lg px-3 py-1.5 text-sm text-muted transition-colors duration-200 hover:bg-ink/5 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                                >
                                  {t(`nav.${grand.key}`)}
                                </a>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <MouseModeToggle />
          <LanguageSwitcher />
          <a
            href="#kontak"
            className="hidden rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-accent xl:inline-block"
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
          open
            ? 'max-h-[calc(100vh-5rem)] overflow-y-auto opacity-100'
            : 'max-h-0 border-t-transparent opacity-0'
        }`}
      >
        <ul className="container-page flex flex-col py-3">
          {navItems.map(({ key, href, children }) => (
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

              {children && (
                <ul className="mb-2 ml-4 border-l border-ink/10 pl-4">
                  {children.map((child) => (
                    <li key={child.href}>
                      <a
                        href={child.href}
                        onClick={() => setOpen(false)}
                        className="block py-2 text-sm text-muted transition-colors hover:text-accent"
                      >
                        {t(`nav.${child.key}`)}
                      </a>

                      {child.children && (
                        <ul className="mb-1 ml-3 border-l border-ink/10 pl-3">
                          {child.children.map((grand) => (
                            <li key={grand.href}>
                              <a
                                href={grand.href}
                                onClick={() => setOpen(false)}
                                className="block py-1.5 text-sm text-muted transition-colors hover:text-accent"
                              >
                                {t(`nav.${grand.key}`)}
                              </a>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        <div className="container-page flex flex-wrap items-center gap-3 border-t border-ink/5 py-4">
          <LanguageSwitcher variant="inline" />
          <MouseModeToggle showLabel />
        </div>
      </div>
    </header>
  )
}
