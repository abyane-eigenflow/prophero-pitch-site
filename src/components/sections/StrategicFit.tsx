import { Section } from '@/components/ui/Section'
import { VERTICALS, ITALY_BUILDS } from '@/data/strategic-fit'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import { CheckCircle2, RefreshCw, Hammer } from 'lucide-react'

const STATUS_CONFIG = {
  direct: {
    icon: CheckCircle2,
    color: 'text-accent-green',
    bg: 'bg-accent-green/10 border-accent-green/30',
    label: 'Direct transfer',
  },
  adapt: {
    icon: RefreshCw,
    color: 'text-accent-amber',
    bg: 'bg-accent-amber/10 border-accent-amber/30',
    label: 'Requires adaptation',
  },
  build: {
    icon: Hammer,
    color: 'text-azzurro-300',
    bg: 'bg-azzurro-500/10 border-azzurro-500/30',
    label: 'Build from scratch',
  },
}

export function StrategicFit() {
  const directCount = VERTICALS.filter((v) => v.transferability === 'direct').length
  const adaptCount = VERTICALS.filter((v) => v.transferability === 'adapt').length
  const buildCount = VERTICALS.filter((v) => v.transferability === 'build').length

  return (
    <Section
      id="strategic-fit"
      eyebrow="Section 7 · Does the model transfer?"
      title={
        <>
          <span className="text-ink-50">6 verticals.</span>{' '}
          <span className="italic text-azzurro-300">4 transfer directly.</span>
        </>
      }
      subtitle="The bar: does your buy + renovate + manage + finance + AI advisor model actually work in Italy, or does each vertical need to be rebuilt? Answer below — 4 transfer directly, 2 require local adaptation, zero require a full rebuild. This is why Italy unit economics compound instead of restart."
      maxWidth="xl"
    >
      {/* Summary */}
      <div className="mb-8 grid gap-4 md:grid-cols-3">
        <SummaryCard count={directCount} total={6} label="Direct transfer" status="direct" />
        <SummaryCard count={adaptCount} total={6} label="Requires adaptation" status="adapt" />
        <SummaryCard count={buildCount} total={6} label="Build from scratch" status="build" />
      </div>

      {/* Vertical transfer table */}
      <div className="overflow-hidden rounded-xl border border-ink-700 bg-ink-900/40 mb-10">
        <div className="bg-ink-900/70 border-b border-ink-700 px-6 py-3 text-xs uppercase tracking-[0.2em] text-azzurro-400">
          Vertical-by-vertical transferability
        </div>
        <div className="divide-y divide-ink-800">
          {VERTICALS.map((v, i) => {
            const config = STATUS_CONFIG[v.transferability]
            const Icon = config.icon
            return (
              <motion.div
                key={v.vertical}
                className="grid grid-cols-1 gap-4 p-5 md:grid-cols-[1.2fr_1fr_2fr] items-start"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <div>
                  <div className="mb-1 flex items-center gap-2">
                    <Icon size={14} className={config.color} />
                    <span className={cn('text-[10px] uppercase tracking-[0.15em] font-semibold', config.color)}>
                      {config.label}
                    </span>
                  </div>
                  <h4 className="font-display text-lg text-ink-100">{v.vertical}</h4>
                  <div className="mt-1 text-xs text-ink-400">
                    {v.revenue} · {v.grossMargin} GM
                  </div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.15em] text-ink-500 mb-1">
                    Timeline
                  </div>
                  <div className="text-sm text-ink-200 numeral tabular-nums">{v.transferEffort}</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.15em] text-ink-500 mb-1">
                    Action
                  </div>
                  <p className="text-sm text-ink-300 leading-relaxed">{v.action}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* What needs to be built for Italy */}
      <div>
        <div className="mb-4 text-xs uppercase tracking-[0.2em] text-azzurro-400">
          What to build specifically for Italy (~€160-200k CAPEX + 4 months)
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {ITALY_BUILDS.map((b, i) => (
            <motion.div
              key={b.item}
              className="rounded-xl border border-ink-700 bg-ink-900/40 p-5"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="mb-2 flex items-start justify-between gap-3">
                <h4 className="font-display text-lg text-ink-100 leading-tight">{b.item}</h4>
                <div className="shrink-0 text-right">
                  <div className="font-display text-lg text-azzurro-300 numeral tabular-nums">
                    {b.budget}
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.1em] text-ink-500">
                    {b.timeline}
                  </div>
                </div>
              </div>
              <p className="text-sm text-ink-300 leading-relaxed">{b.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div
        className="mt-8 rounded-xl border border-accent-green/30 bg-accent-green/5 p-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <p className="text-ink-200 leading-relaxed">
          <strong className="text-accent-green">Biggest risk:</strong> Italian Closer productivity ramps 30% slower than Spain (45 extra days sales cycle, commercialista consultation, family decision-making norms). If productivity stuck at 7 Eng/Closer/mo (vs Spain fully-ramped 17), Y3 revenue -30%, EBITDA shifts from +0.7% to -9.7%. <strong className="text-ink-50">Mitigation:</strong> commercialista channel delivers pre-qualified leads (~30% lead Closer workload reduction); ex-Casavo hires come with 15-30 warm agent relationships each; Italian avg ticket is 15% higher than Spain partially offsetting volume. Fast-fail monitoring Month 6 gate (see KPIs).
        </p>
      </motion.div>
    </Section>
  )
}

function SummaryCard({
  count,
  total,
  label,
  status,
}: {
  count: number
  total: number
  label: string
  status: keyof typeof STATUS_CONFIG
}) {
  const config = STATUS_CONFIG[status]
  const Icon = config.icon
  return (
    <div className={cn('rounded-xl border p-5', config.bg)}>
      <div className="mb-2 flex items-center gap-2">
        <Icon size={16} className={config.color} />
        <span className={cn('text-[10px] uppercase tracking-[0.15em] font-semibold', config.color)}>
          {label}
        </span>
      </div>
      <div className="font-display text-4xl numeral tabular-nums text-ink-50">
        {count}<span className="text-ink-500 text-2xl">/{total}</span>
      </div>
    </div>
  )
}
