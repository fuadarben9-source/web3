import Reveal from './Reveal.jsx'

/** Judul section yang konsisten: nomor, label kecil, judul besar, deskripsi. */
export default function SectionHeading({ number, label, title, description }) {
  return (
    <Reveal className="mb-10 max-w-2xl sm:mb-14">
      <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
        <span>{number}</span>
        <span className="h-px w-8 bg-accent/50" />
        <span>{label}</span>
      </p>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      )}
    </Reveal>
  )
}
