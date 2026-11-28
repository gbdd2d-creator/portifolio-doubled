import { Star } from 'lucide-react'
import Reveal from './Reveal'
import { testimonials } from '../data/testimonials'

function initials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}

export default function Testimonials() {
  return (
    <section id="depoimentos" className="scroll-mt-20 px-5 py-24 sm:px-10 lg:px-16">
      <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <div>
          <div className="mb-3 flex items-center gap-3">
            <span className="font-sans text-sm font-bold tabular-nums text-primary">05</span>
            <span className="h-px w-8 bg-primary/60" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-400">
              O que dizem
            </span>
          </div>
          <h2 className="font-sans text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Clientes satisfeitos
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-slate-400">
          Depoimentos reais de quem já contratou o Double'D Creator.
        </p>
      </Reveal>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.08}>
            <article className="card-surface rounded-2xl border border-white/[0.07] p-6">
              <div className="flex items-center gap-3 mb-4">
                <span
                  aria-hidden="true"
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-primary/30 to-secondary/20 text-sm font-bold text-white ring-2 ring-primary/25"
                >
                  {initials(t.name)}
                </span>
                <div>
                  <h3 className="font-sans text-sm font-semibold text-white">{t.name}</h3>
                  <p className="text-[11px] text-slate-500">{t.role}</p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-slate-300 mb-6">{t.text}</p>

              <div className="flex items-center gap-1 text-yellow-400">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={16}
                    className={star <= t.rating ? 'fill-yellow-400' : 'text-slate-600'}
                  />
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
