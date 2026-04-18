import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Section } from '@/components/ui/Section'
import { RISKS, type Risk } from '@/data/risks'
import { cn } from '@/lib/utils'

const PROB_ORDER: Record<Risk['probability'], number> = { L: 1, 'L-M': 2, M: 3, 'M-H': 4, H: 5 }

// Map probability to grid row / impact to grid col
function probRow(p: Risk['probability']) {
  return PROB_ORDER[p]
}

function impactCol(r: Risk) {
  const absImpact = Math.abs((r.impactLow + r.impactHigh) / 2)
  if (absImpact >= 800) return 5
  if (absImpact >= 500) return 4
  if (absImpact >= 300) return 3
  if (absImpact >= 150) return 2
  return 1
}

function heatColor(probIdx: number, impactIdx: number) {
  const sum = probIdx + impactIdx
  if (sum >= 8) return 'bg-accent-red/30 border-accent-red/50'
  if (sum >= 6) return 'bg-accent-amber/30 border-accent-amber/50'
  if (sum >= 4) return 'bg-azzurro-500/20 border-azzurro-500/40'
  return 'bg-ink-700/30 border-ink-700'
}

export function RiskMatrix() {
  const [hovered, setHovered] = useState<Risk | null>(null)

  // 5x5 grid cells
  const grid: (Risk[])[][] = Array.from({ length: 5 }, () =>
    Array.from({ length: 5 }, () => [] as Risk[]),
  )
  RISKS.forEach((r) => {
    const row = probRow(r.probability) - 1
    const col = impactCol(r) - 1
    grid[4 - row][col].push(r)
  })

  return (
    <Section
      id="risk-matrix"
      eyebrow="Section 9 · Pre-emptive risk disclosure"
      title="10 risks. Quantified. Mitigated."
      subtitle="Hover any cell to see the risk detail. Even aggregate expected-value materialization (~$1.8M additional cash need) stays within your existing capital stack. No single risk kills the thesis. The top 3 (commercialista compliance, Closer productivity, 2027 Budget surprise) are disclosed up-front rather than defended reactively."
      maxWidth="xl"
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        {/* Matrix */}
        <div>
          <div className="rounded-xl border border-ink-700 bg-ink-900/40 p-6">
            <div className="mb-6 text-xs uppercase tracking-[0.2em] text-azzurro-400">
              Probability × Impact matrix
            </div>
            {/* Y axis label */}
            <div className="flex gap-3">
              <div className="flex shrink-0 flex-col items-center justify-center pr-2 text-[10px] uppercase tracking-[0.15em] text-ink-500">
                <span className="[writing-mode:vertical-rl] rotate-180">Probability →</span>
              </div>
              <div className="flex-1">
                <div className="grid grid-cols-5 gap-1">
                  {grid.map((row, rowIdx) =>
                    row.map((cell, colIdx) => (
                      <div
                        key={`${rowIdx}-${colIdx}`}
                        className={cn(
                          'aspect-square min-h-16 rounded border p-1 transition-all',
                          heatColor(5 - rowIdx, colIdx + 1),
                          cell.length > 0 && 'cursor-pointer hover:scale-105',
                        )}
                      >
                        <div className="flex flex-wrap gap-1">
                          {cell.map((r) => (
                            <button
                              key={r.id}
                              onMouseEnter={() => setHovered(r)}
                              onClick={() => setHovered(r)}
                              className={cn(
                                'flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-semibold transition-transform',
                                hovered?.id === r.id
                                  ? 'scale-125 bg-azzurro-500 text-ink-50'
                                  : 'bg-ink-900/80 text-ink-200 hover:bg-ink-800',
                              )}
                            >
                              {r.id}
                            </button>
                          ))}
                        </div>
                      </div>
                    )),
                  )}
                </div>
                <div className="mt-2 flex items-center justify-between text-[10px] uppercase tracking-[0.15em] text-ink-500">
                  <span>Low impact</span>
                  <span>Impact ($k) →</span>
                  <span>High impact</span>
                </div>
              </div>
            </div>
          </div>

          {/* Aggregate */}
          <div className="mt-4 rounded-lg border border-azzurro-500/30 bg-azzurro-500/5 p-4 text-sm text-azzurro-200">
            <div className="flex items-center justify-between">
              <span>Aggregate expected-value impact (all risks):</span>
              <span className="font-display text-xl numeral tabular-nums">~$1.8M add'l</span>
            </div>
            <div className="mt-1 text-xs text-ink-400">
              Plus mitigation investment: ~$190k. Still fundable inside existing €12M cash balance.
            </div>
          </div>
        </div>

        {/* Risk detail panel */}
        <div className="rounded-xl border border-ink-700 bg-ink-900/40 p-6 min-h-[400px]">
          <div className="mb-4 text-xs uppercase tracking-[0.2em] text-azzurro-400">
            {hovered ? `Risk ${hovered.id}` : 'Hover a risk to see detail'}
          </div>
          <AnimatePresence mode="wait">
            {hovered ? (
              <motion.div
                key={hovered.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <h3 className="font-display text-2xl text-ink-100 mb-4 leading-tight">
                  {hovered.title}
                </h3>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <DetailStat label="Probability" value={`${hovered.probability} (${hovered.probabilityPct}%)`} />
                  <DetailStat
                    label="Impact $k cumul."
                    value={`${hovered.impactLow} to ${hovered.impactHigh}`}
                  />
                  <DetailStat label="Residual (post-mitig.)" value={hovered.residual} accent="green" />
                  <DetailStat label="Mitigation cost" value={`$${Math.abs(hovered.mitigationCost)}k`} />
                </div>
                <div className="rounded-lg border-l-2 border-accent-green bg-accent-green/5 py-3 pl-4 pr-3 text-sm text-ink-200 leading-relaxed">
                  <div className="mb-1 text-[10px] uppercase tracking-[0.15em] text-accent-green font-medium">
                    Mitigation
                  </div>
                  {hovered.mitigation}
                </div>
              </motion.div>
            ) : (
              <div className="text-sm text-ink-500 space-y-3">
                <p className="italic">The 3 highest-probability risks are surfaced proactively:</p>
                <ul className="space-y-2">
                  <li><strong className="text-ink-300">#2 Closer productivity stuck 7 Eng/mo</strong> — M (40%), Closer productivity addressed by commercialista pre-qualified leads</li>
                  <li><strong className="text-ink-300">#7 VP International not hired</strong> — M (35%), gate-dependent</li>
                  <li><strong className="text-ink-300">#9 Notary API delays</strong> — M (35%), Italian tech consultancy backup</li>
                </ul>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* All risks table */}
      <div className="mt-8 overflow-hidden rounded-xl border border-ink-700 bg-ink-900/40">
        <div className="bg-ink-900/70 border-b border-ink-700 px-6 py-3 text-xs uppercase tracking-[0.2em] text-azzurro-400">
          All 10 risks
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs uppercase tracking-[0.1em] text-ink-400">
                <th className="p-3 text-left font-medium w-12">#</th>
                <th className="p-3 text-left font-medium">Risk</th>
                <th className="p-3 text-center font-medium">Prob</th>
                <th className="p-3 text-right font-medium">Impact ($k)</th>
                <th className="p-3 text-center font-medium">Residual</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-800">
              {RISKS.map((r) => (
                <tr
                  key={r.id}
                  className={cn(
                    'cursor-pointer transition-colors hover:bg-ink-800/40',
                    hovered?.id === r.id && 'bg-azzurro-900/20',
                  )}
                  onMouseEnter={() => setHovered(r)}
                >
                  <td className="p-3 text-ink-400">{r.id}</td>
                  <td className="p-3 text-ink-200">{r.title}</td>
                  <td className="p-3 text-center text-ink-300">{r.probability}</td>
                  <td className="p-3 text-right numeral tabular-nums text-ink-300">
                    {r.impactLow} to {r.impactHigh}
                  </td>
                  <td className="p-3 text-center">
                    <span className={cn(
                      'rounded px-2 py-0.5 text-[10px] font-semibold',
                      r.residual === 'L' ? 'bg-accent-green/20 text-accent-green' : 'bg-accent-amber/20 text-accent-amber',
                    )}>
                      {r.residual}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Section>
  )
}

function DetailStat({ label, value, accent }: { label: string; value: string; accent?: 'green' }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-[0.15em] text-ink-500 mb-1">{label}</div>
      <div className={cn('font-display text-lg', accent === 'green' ? 'text-accent-green' : 'text-ink-100')}>
        {value}
      </div>
    </div>
  )
}
