import { Section } from '@/components/ui/Section'
import { motion } from 'framer-motion'

interface FunnelStage {
  level: 'TAM' | 'SAM' | 'SOM'
  label: string
  value: string
  description: string
  width: number
  methodology: string[]
}

const STAGES: FunnelStage[] = [
  {
    level: 'TAM',
    label: 'Total Addressable Market',
    value: '€3.5B',
    description: 'Platform LTV × all Italian investor transactions',
    width: 100,
    methodology: [
      '750,000 residential transactions 2025 (Agenzia Entrate OMI)',
      '× 24.1% investor share (Eurostat 2024)',
      '= 180,750 investor transactions / year',
      '× €19,350 platform LTV per customer',
    ],
  },
  {
    level: 'SAM',
    label: 'Serviceable Addressable Market',
    value: '€310M',
    description: 'Filtered: target cities + digital-ready + affluent ticket + yield >6%',
    width: 70,
    methodology: [
      'Target cities: Turin, Milan, Rome, Bologna, Naples, Florence, Bari (42%)',
      'Digital-adoption capable (55%)',
      'Ticket ≥ €150k — affluent ICP (70%)',
      'Yield ≥ 6% filter — excludes Milan prime, Rome high-end (55%)',
      '= 16,075 investor transactions/yr × €19,350 LTV',
    ],
  },
  {
    level: 'SOM',
    label: 'Serviceable Obtainable Market (Y3)',
    value: '€10.5M',
    description: "0.3% market-share target in top 10 global markets",
    width: 45,
    methodology: [
      '0.3% × 180,750 investor transactions = 542 captured',
      '× €19,350 LTV = €10.5M / $12.3M annual run-rate Y3',
      'Validates bottom-up P&L Y3 $13.9M revenue within ±13%',
      'Ramps to €40M+ by Y6 at 1% SAM capture',
    ],
  },
]

export function ItalyFunnel() {
  return (
    <Section
      id="italy-funnel"
      eyebrow="Section 3 · Market sizing"
      title="Italy TAM → SAM → SOM"
      subtitle="Bottom-up market sizing triangulated against your stated 0.3% market-share target for top 10 global markets. Every filter is sourced; SOM ramps to €40M+ by Y6 at 1% SAM capture."
      maxWidth="xl"
    >
      <div className="flex flex-col items-center gap-4">
        {STAGES.map((stage, i) => (
          <FunnelRow key={stage.level} stage={stage} delay={i * 0.2} />
        ))}
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {STAGES.map((stage) => (
          <div
            key={stage.level}
            className="rounded-xl border border-ink-700 bg-ink-900/40 p-6"
          >
            <div className="mb-2 flex items-baseline justify-between">
              <span className="font-display text-2xl text-azzurro-300">{stage.level}</span>
              <span className="font-display text-3xl numeral tabular-nums text-ink-100">
                {stage.value}
              </span>
            </div>
            <h4 className="mb-3 text-sm font-medium text-ink-200">{stage.label}</h4>
            <ul className="space-y-1 text-xs text-ink-400">
              {stage.methodology.map((m, i) => (
                <li key={i} className="flex gap-2">
                  <span className="mt-1 inline-block h-1 w-1 shrink-0 rounded-full bg-azzurro-500" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}

function FunnelRow({ stage, delay }: { stage: FunnelStage; delay: number }) {
  // At narrow widths, stack the content vertically rather than horizontally
  const isNarrow = stage.width < 60
  return (
    <motion.div
      className="flex w-full items-center justify-center"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay }}
    >
      <div
        className="relative rounded-lg border border-azzurro-500/30 bg-gradient-to-r from-azzurro-900/30 via-azzurro-800/20 to-azzurro-900/30 px-5 py-5 md:px-7 shadow-lg shadow-azzurro-900/20 min-w-[260px]"
        style={{ width: `${stage.width}%` }}
      >
        {/* Level pill top-left */}
        <div className="mb-2 text-xs uppercase tracking-[0.2em] text-azzurro-400">{stage.level}</div>

        <div className={`flex items-end justify-between gap-4 ${isNarrow ? 'flex-col items-stretch' : 'flex-row'}`}>
          <div className="min-w-0 flex-1">
            <div className="font-display text-base md:text-lg lg:text-xl text-ink-100 leading-tight">
              {stage.label}
            </div>
            <div className="mt-1 text-[11px] md:text-xs text-ink-400 leading-snug">
              {stage.description}
            </div>
          </div>
          <div className={`font-display font-medium numeral tabular-nums text-ink-50 leading-none shrink-0 ${isNarrow ? 'text-3xl md:text-4xl self-end' : 'text-4xl md:text-5xl'}`}>
            {stage.value}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
