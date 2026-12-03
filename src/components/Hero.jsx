import { personal } from '../data/portfolio.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import Reveal from './Reveal.jsx'
import { ArrowDown, ArrowRight, MailIcon } from './icons.jsx'

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section
      id="beranda"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-paper pb-24 pt-32"
    >
      {/* Dekorasi latar yang sangat halus */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-20rem] -translate-x-1/2">
          <div className="animate-drift h-[40rem] w-[40rem] rounded-full bg-accent/[0.07] blur-3xl" />
        </div>
        <div className="absolute -bottom-40 -right-40 h-[34rem] w-[34rem] rounded-full bg-accent/[0.05] blur-3xl animate-float-delayed" />
        <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(to_right,rgba(24,24,27,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(24,24,27,0.05)_1px,transparent_1px)] [background-size:80px_80px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)]" />
      </div>

      <div className="container-page relative z-10 text-center">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/70 px-4 py-2 text-xs font-medium text-muted shadow-sm">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
            {t('hero.availability')}
          </span>
        </Reveal>

        <Reveal delay={80}>
          <p className="mt-10 text-sm font-medium uppercase tracking-[0.3em] text-muted">
            {t('hero.greeting')}
          </p>
        </Reveal>

        <Reveal delay={140}>
          <h1 className="mt-4 font-display text-5xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-8xl">
            {personal.name}
          </h1>
        </Reveal>

        <Reveal delay={200}>
          <div className="mt-6 flex flex-col items-center gap-4">
            <p className="font-display text-xl font-medium text-accent sm:text-2xl">
              {t('hero.role')}
            </p>
            <span className="animate-line-grow h-px w-16 bg-accent/60" />
          </div>
        </Reveal>

        <Reveal delay={260}>
          <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {t('hero.description')}
          </p>
        </Reveal>

        <Reveal delay={320}>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#proyek"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-dark active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 sm:w-auto"
            >
              {t('hero.ctaProjects')}
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
            <a
              href="#kontak"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-ink/15 bg-white/60 px-7 py-3.5 text-sm font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-ink/30 hover:bg-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 sm:w-auto"
            >
              <MailIcon className="h-4 w-4" />
              {t('hero.ctaContact')}
            </a>
          </div>
        </Reveal>
      </div>

      <a
        href="#tentang"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent sm:flex"
      >
        {t('hero.scroll')}
        <ArrowDown className="animate-scroll-cue h-4 w-4" />
      </a>
    </section>
  )
}
