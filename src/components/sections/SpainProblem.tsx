import { useState } from 'react'
import { Section } from '@/components/ui/Section'
import { KillerChart } from '@/components/charts/KillerChart'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, CheckCircle2, XCircle, AlertCircle } from 'lucide-react'
import { MARKET_CRITERIA, MARKETS, MARKET_LABELS, MARKET_FLAGS, type MarketKey } from '@/data/markets'
import { cn } from '@/lib/utils'

export function SpainProblem() {
  const [showMatrix, setShowMatrix] = useState(false)

  return (
    <Section
      id="spain-problem"
      eyebrow="The framing"
      title={
        <>
          <span className="text-ink-50">4 candidates.</span>{' '}
          <span className="italic text-azzurro-300">One recommendation.</span>
        </>
      }
      subtitle="Italy, Mexico, UK, UAE. The 4-way comparison below — capital efficiency, yield/appreciation fit, model compatibility, path to EBITDA+. Italy is not the biggest or flashiest; it's the only one where the existing playbook compounds rather than needing to be rebuilt."
      maxWidth="xl"
    >
      <KillerChart />

      {/* Toggle for detailed matrix */}
      <div className="mt-10">
        <button
          onClick={() => setShowMatrix((s) => !s)}
          className="flex w-full items-center justify-between rounded-xl border border-ink-700 bg-ink-900/40 px-6 py-4 transition-all hover:border-ink-500 hover:bg-ink-900/60"
        >
          <div className="text-left">
            <div className="text-xs uppercase tracking-[0.2em] text-azzurro-400 mb-0.5">
              Detailed comparison
            </div>
            <div className="text-sm text-ink-200">
              Full matrix — 10 criteria × 4 markets, with pass/fail status per criterion
            </div>
          </div>
          <motion.div animate={{ rotate: showMatrix ? 180 : 0 }}>
            <ChevronDown size={20} className="text-ink-400" />
          </motion.div>
        </button>

        <AnimatePresence>
          {showMatrix && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="overflow-hidden"
            >
              <div className="mt-4 overflow-x-auto rounded-xl border border-ink-700 bg-ink-900/40">
                <table className="w-full min-w-[900px] text-sm">
                  <thead>
                    <tr className="border-b border-ink-700 text-xs uppercase tracking-[0.1em] text-ink-400">
                      <th className="p-3 text-left font-medium sticky left-0 bg-ink-900">Criterion</th>
                      {MARKETS.map((m) => (
                        <th key={m} className={cn('p-3 text-left font-medium', m === 'italy' && 'bg-azzurro-900/20 text-azzurro-300')}>
                          <span className="mr-1.5">{MARKET_FLAGS[m]}</span>
                          {MARKET_LABELS[m]}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ink-800">
                    {MARKET_CRITERIA.map((c, i) => (
                      <tr key={c.label} className={cn(i % 2 === 0 && 'bg-ink-900/20')}>
                        <td className="p-3 font-medium text-ink-200 text-xs sticky left-0 bg-inherit">
                          {c.label}
                        </td>
                        {MARKETS.map((m) => (
                          <CriterionCell key={m} market={m} criterion={c} />
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-ink-500 px-2">
                <StatusLegend status="pass" label="Pass" />
                <StatusLegend status="partial" label="Partial" />
                <StatusLegend status="fail" label="Fail" />
                <span className="ml-auto">Hover a cell for detail</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Section>
  )
}

function CriterionCell({ market, criterion }: { market: MarketKey; criterion: typeof MARKET_CRITERIA[number] }) {
  const status = criterion.status?.[market]
  const value = criterion.values[market]
  const statusIcon = status === 'pass' ? <CheckCircle2 size={12} className="text-accent-green shrink-0 mt-0.5" /> : status === 'fail' ? <XCircle size={12} className="text-accent-red shrink-0 mt-0.5" /> : status === 'partial' ? <AlertCircle size={12} className="text-accent-amber shrink-0 mt-0.5" /> : null

  return (
    <td className={cn('p-3 text-xs align-top', market === 'italy' && 'bg-azzurro-900/10')}>
      <div className="flex gap-1.5">
        {statusIcon}
        <span className={cn(market === 'italy' ? 'text-azzurro-100' : 'text-ink-300')}>
          {value}
        </span>
      </div>
    </td>
  )
}

function StatusLegend({ status, label }: { status: 'pass' | 'partial' | 'fail'; label: string }) {
  const Icon = status === 'pass' ? CheckCircle2 : status === 'partial' ? AlertCircle : XCircle
  const color = status === 'pass' ? 'text-accent-green' : status === 'partial' ? 'text-accent-amber' : 'text-accent-red'
  return (
    <span className="flex items-center gap-1">
      <Icon size={12} className={color} />
      {label}
    </span>
  )
}
