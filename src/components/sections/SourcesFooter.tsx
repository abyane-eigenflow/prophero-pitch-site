import { Section } from '@/components/ui/Section'
import { SOURCES, METHODOLOGY_NOTE, DELIVERABLE_META } from '@/data/sources'
import { ExternalLink } from 'lucide-react'
import { useMemo } from 'react'

export function SourcesFooter() {
  // Group by category
  const grouped = useMemo(() => {
    const g: Record<string, typeof SOURCES> = {}
    SOURCES.forEach((s) => {
      if (!g[s.category]) g[s.category] = []
      g[s.category].push(s)
    })
    return g
  }, [])

  return (
    <Section
      id="sources"
      eyebrow="Appendix · Sources & methodology"
      title="Every claim has a source."
      subtitle="The recommendation stands on the documents you provided + secondary market research (Nomisma, CBRE, Knight Frank, Hamptons, Bayut, GlobalPropertyGuide, HMRC, ISTAT). Zero primary research was conducted — expert interviews and field validation remain the single biggest gap and a clear next-step item."
      maxWidth="xl"
      dark
    >
      {/* Methodology */}
      <div className="mb-12 grid gap-6 md:grid-cols-3">
        <div className="rounded-xl border border-ink-700 bg-ink-900/40 p-5">
          <div className="mb-3 text-xs uppercase tracking-[0.2em] text-accent-green font-semibold">
            Primary sources
          </div>
          <ul className="space-y-2 text-sm text-ink-300">
            {METHODOLOGY_NOTE.primary.map((p, i) => (
              <li key={i} className="flex gap-2">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent-green" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-ink-700 bg-ink-900/40 p-5">
          <div className="mb-3 text-xs uppercase tracking-[0.2em] text-azzurro-400 font-semibold">
            Secondary sources
          </div>
          <ul className="space-y-2 text-sm text-ink-300">
            {METHODOLOGY_NOTE.secondary.map((p, i) => (
              <li key={i} className="flex gap-2">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-azzurro-500" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-accent-amber/30 bg-accent-amber/5 p-5">
          <div className="mb-3 text-xs uppercase tracking-[0.2em] text-accent-amber font-semibold">
            Limitations (disclosed)
          </div>
          <ul className="space-y-2 text-sm text-ink-300">
            {METHODOLOGY_NOTE.limitations.map((p, i) => (
              <li key={i} className="flex gap-2">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent-amber" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Sources by category */}
      <div className="grid gap-6 md:grid-cols-2">
        {Object.entries(grouped).map(([category, items]) => (
          <div key={category} className="rounded-xl border border-ink-700 bg-ink-900/30 p-5">
            <div className="mb-3 text-xs uppercase tracking-[0.15em] text-ink-400 font-semibold">
              {category}
            </div>
            <ul className="space-y-1.5">
              {items.map((s, i) => (
                <li key={i} className="flex items-baseline justify-between gap-3 text-xs border-b border-ink-800/50 pb-1.5 last:border-0">
                  <span className="text-ink-300 flex items-center gap-1">
                    {s.url ? (
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-azzurro-300 flex items-center gap-1 transition-colors"
                      >
                        {s.label}
                        <ExternalLink size={10} />
                      </a>
                    ) : (
                      s.label
                    )}
                  </span>
                  <span className="shrink-0 text-ink-500 mono">{s.date}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Footer meta */}
      <div className="mt-16 border-t border-ink-700 pt-8">
        <div className="grid gap-4 text-xs text-ink-500 md:grid-cols-2">
          <div>
            <div className="mb-1 font-semibold text-ink-400">{DELIVERABLE_META.title}</div>
            <div>{DELIVERABLE_META.subtitle}</div>
            <div className="mt-2">{DELIVERABLE_META.fxBase}</div>
          </div>
          <div className="md:text-right">
            <div>{DELIVERABLE_META.preparedFor}</div>
            <div className="mt-1">Delivery date: {DELIVERABLE_META.deliveryDate}</div>
            <div className="mt-4 text-[10px] uppercase tracking-[0.2em] text-ink-600">
              Full markdown deliverable · 14,573 words · 12 sections
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
