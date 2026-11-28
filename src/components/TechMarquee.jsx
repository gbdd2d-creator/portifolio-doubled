// Faixa infinita de tecnologias / ferramentas
const techs = [
  'React', 'Vite', 'Tailwind CSS', 'JavaScript', 'HTML5', 'CSS3',
  'Node.js', 'Python', 'Flask', 'Firebase', 'PowerShell',
  'Photoshop', 'After Effects', 'UI / UX', 'Figma',
]

export default function TechMarquee() {
  const row = [...techs, ...techs]
  return (
    <div className="relative overflow-hidden border-y border-white/[0.06] bg-white/[0.015] py-5">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink-950 to-transparent" />
      <div className="flex w-max animate-marquee items-center gap-3 hover:[animation-play-state:paused]">
        {row.map((t, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.07] bg-white/[0.02] px-4 py-1.5 text-sm font-medium text-slate-400 transition-colors duration-200 hover:border-primary/30 hover:text-primary"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary/50" />
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}
