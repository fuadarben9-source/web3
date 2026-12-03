import { personal } from '../data/portfolio.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { ArrowDown } from './icons.jsx'
import VisitorStats from './VisitorStats.jsx'

export default function Footer() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  return (
    <footer className="bg-ink py-10">
      <div className="container-page">
        <VisitorStats />

        <div className="mt-8 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-8 sm:flex-row">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/10 font-display text-[11px] font-semibold text-white">
              {personal.initials}
            </span>
            <p className="text-sm text-white/60">
              © {year} {personal.name}. {t('footer.madeWith')}
            </p>
          </div>

          <a
            href="#beranda"
            className="group inline-flex items-center gap-2 text-sm font-medium text-white/60 transition-colors hover:text-white"
          >
            {t('footer.backToTop')}
            <ArrowDown className="h-4 w-4 rotate-180 transition-transform duration-200 group-hover:-translate-y-1" />
          </a>
        </div>
      </div>
    </footer>
  )
}
