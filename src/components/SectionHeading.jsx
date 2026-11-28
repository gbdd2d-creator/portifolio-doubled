import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, description, index }) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      {eyebrow && (
        <div className="mb-4 flex items-center gap-3">
          {typeof index === 'number' && (
            <span className="font-sans text-xs font-bold tabular-nums text-primary">{String(index).padStart(2, '0')}</span>
          )}
          <span className="h-px w-6 bg-primary/60" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-400">{eyebrow}</span>
        </div>
      )}
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 text-base leading-relaxed text-slate-400">{description}</p>}
    </Reveal>
  )
}
