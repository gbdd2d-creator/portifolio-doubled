import { Check, MessageCircle, Sparkles } from 'lucide-react'
import Reveal from './Reveal'
import { profile } from '../config'
import { useLang } from '../i18n'

function waLink(message) {
  return `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(message)}`
}

/* Pacotes de serviço: prazo + o que está incluso, sem preço fixo.
   O objetivo é filtrar curioso e acelerar o fechamento. */
export default function Packages() {
  const { t } = useLang()

  return (
    <section id="pacotes" className="scroll-mt-20 px-5 py-24 sm:px-10 lg:px-16">
      <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <div>
          <div className="mb-3 flex items-center gap-3">
            <span className="font-sans text-sm font-bold tabular-nums text-primary">06</span>
            <span className="h-px w-8 bg-primary/60" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-400">
              {t.packages.eyebrow}
            </span>
          </div>
          <h2 className="font-sans text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            {t.packages.title}
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-slate-400">{t.packages.desc}</p>
      </Reveal>

      <div className="grid gap-5 lg:grid-cols-3">
        {t.packages.items.map((pkg, i) => (
          <Reveal key={pkg.title} delay={i * 0.08}>
            <article
              className={`flex h-full flex-col rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-1 ${
                pkg.highlight
                  ? 'border-primary/40 bg-gradient-to-b from-primary/[0.08] to-transparent shadow-glow'
                  : 'border-white/10 bg-white/[0.02] hover:border-white/20'
              }`}
            >
              {pkg.highlight && (
                <span className="mb-4 inline-flex w-fit items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">
                  <Sparkles size={11} />
                  {t.packages.popular}
                </span>
              )}

              <h3 className="font-sans text-xl font-bold text-white">{pkg.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{pkg.desc}</p>

              <div className="mt-5 flex items-baseline gap-2 border-y border-white/10 py-4">
                <span className="text-[11px] uppercase tracking-wider text-slate-500">{t.packages.deadline}</span>
                <span className="ml-auto font-sans text-lg font-bold text-white">{pkg.deadline}</span>
              </div>

              <ul className="mt-5 flex flex-1 flex-col gap-2.5">
                {pkg.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300">
                    <Check size={15} className="mt-0.5 shrink-0 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>

              <a
                href={waLink(t.packages.msg.replace('{pkg}', pkg.title))}
                target="_blank"
                rel="noopener noreferrer"
                className={`${pkg.highlight ? 'btn-primary' : 'btn-ghost'} mt-7 w-full`}
              >
                <MessageCircle size={16} />
                {t.packages.cta}
              </a>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-6">
        <p className="text-center text-xs leading-relaxed text-slate-500">{t.packages.note}</p>
      </Reveal>
    </section>
  )
}