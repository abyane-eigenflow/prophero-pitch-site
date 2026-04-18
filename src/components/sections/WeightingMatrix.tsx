import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Section } from '@/components/ui/Section'
import { Slider } from '@/components/ui/Slider'
import { cn } from '@/lib/utils'
import {
  MARKETS,
  MARKET_LABELS,
  MARKET_COLORS,
  MARKET_SCORES,
  FINANCE_SCORES,
  OPERATOR_SCORES,
  INVESTOR_SCORES,
  CRITERIA_CONFIG,
  WEIGHT_PRESETS,
  type MarketKey,
  type MarketScores,
} from '@/data/markets'
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Legend,
} from 'recharts'

type PresetKey = 'bc1' | 'cfo' | 'operator' | 'investor' | 'custom'

export function WeightingMatrix() {
  const [preset, setPreset] = useState<PresetKey>('bc1')
  const [weights, setWeights] = useState<MarketScores>(WEIGHT_PRESETS.bc1.weights as unknown as MarketScores)

  const applyPreset = (key: PresetKey) => {
    setPreset(key)
    if (key !== 'custom') {
      setWeights(WEIGHT_PRESETS[key].weights as unknown as MarketScores)
    }
  }

  // When user changes a slider, mark as custom
  const updateWeight = (key: keyof MarketScores, val: number) => {
    setPreset('custom')
    setWeights((w) => ({ ...w, [key]: val }))
  }

  // Which scoring matrix drives the radar — default uses MARKET_SCORES
  // For CFO/operator/investor presets use their tuned scoring
  const baseScoring: Record<MarketKey, MarketScores> = useMemo(() => {
    if (preset === 'cfo') return FINANCE_SCORES
    if (preset === 'operator') return OPERATOR_SCORES
    if (preset === 'investor') return INVESTOR_SCORES
    return MARKET_SCORES
  }, [preset])

  // Normalize weights (in case they don't sum to 100)
  const totalWeight = Object.values(weights).reduce((a, b) => a + b, 0)
  const normalizedWeights = useMemo(() => {
    if (totalWeight === 0) return weights
    const factor = 100 / totalWeight
    return Object.entries(weights).reduce(
      (acc, [k, v]) => ({ ...acc, [k]: v * factor }),
      {} as MarketScores,
    )
  }, [weights, totalWeight])

  // Compute weighted scores for each market
  const weightedScores = useMemo(() => {
    return MARKETS.map((market) => {
      const score = baseScoring[market]
      const weighted = CRITERIA_CONFIG.reduce(
        (sum, c) => sum + score[c.key] * (normalizedWeights[c.key] / 100),
        0,
      )
      return { market, score: Number(weighted.toFixed(2)) }
    }).sort((a, b) => b.score - a.score)
  }, [baseScoring, normalizedWeights])

  const winner = weightedScores[0].market

  // Radar chart data
  const radarData = CRITERIA_CONFIG.map((c) => {
    const entry: Record<string, number | string> = { criterion: c.label }
    MARKETS.forEach((m) => {
      entry[MARKET_LABELS[m]] = baseScoring[m][c.key]
    })
    return entry
  })

  return (
    <Section
      id="weighting-matrix"
      eyebrow="Widget 1 · Live sensitivity"
      title={
        <>
          Change the weights, <span className="italic text-azzurro-300">watch the winner</span>
        </>
      }
      subtitle="The case brief weights (Research 25% / Fit 20% / Financial 25% / Clarity 15% / Q&A 15%) are one lens. Different weights produce different winners: Italy dominates the operator view, but UAE wins the investor-optics view. The recommendation is genuinely contested — make the weighting assumption explicit before defending the answer."
      maxWidth="xl"
    >
      {/* Preset buttons */}
      <div className="mb-8 flex flex-wrap gap-3">
        {(['bc1', 'cfo', 'operator', 'investor'] as const).map((key) => {
          const p = WEIGHT_PRESETS[key]
          const active = preset === key
          return (
            <button
              key={key}
              onClick={() => applyPreset(key)}
              className={cn(
                'rounded-lg border px-4 py-2 text-sm transition-all text-left',
                active
                  ? 'border-azzurro-500 bg-azzurro-500/10 text-azzurro-200'
                  : 'border-ink-700 text-ink-300 hover:border-ink-500 hover:text-ink-100',
              )}
            >
              <div className="font-medium">{p.label}</div>
              <div className="text-[10px] uppercase tracking-[0.1em] opacity-70">
                {p.description}
              </div>
            </button>
          )
        })}
        {preset === 'custom' && (
          <span className="inline-flex items-center rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-xs text-accent-amber">
            Custom weights
          </span>
        )}
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        {/* Sliders + ranking */}
        <div className="space-y-8">
          <div className="rounded-xl border border-ink-700 bg-ink-900/40 p-6">
            <div className="mb-4 text-xs uppercase tracking-[0.2em] text-azzurro-400">
              Criteria weights (must sum to 100%)
            </div>
            <div className="space-y-5">
              {CRITERIA_CONFIG.map((c) => (
                <Slider
                  key={c.key}
                  label={c.label}
                  value={[weights[c.key]]}
                  onValueChange={(v) => updateWeight(c.key, v[0])}
                  min={0}
                  max={50}
                  step={1}
                  valueFormatter={(v) => `${v}%`}
                />
              ))}
              <div className="flex items-center justify-between border-t border-ink-700 pt-3 text-sm">
                <span className="text-ink-400">Total</span>
                <span className={cn(
                  'numeral tabular-nums font-semibold',
                  Math.abs(totalWeight - 100) < 0.5 ? 'text-accent-green' : 'text-accent-amber'
                )}>
                  {totalWeight.toFixed(0)}%
                </span>
              </div>
            </div>
          </div>

          {/* Ranking */}
          <div className="rounded-xl border border-ink-700 bg-ink-900/40 p-6">
            <div className="mb-4 text-xs uppercase tracking-[0.2em] text-azzurro-400">
              Weighted ranking (live)
            </div>
            <div className="space-y-3">
              <AnimatePresence>
                {weightedScores.map((row, i) => (
                  <motion.div
                    key={row.market}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4 }}
                    className={cn(
                      'flex items-center justify-between rounded-lg border p-3',
                      i === 0
                        ? 'border-azzurro-500/50 bg-azzurro-900/20'
                        : 'border-ink-700 bg-ink-900/30',
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={cn(
                          'flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold',
                          i === 0 ? 'bg-azzurro-500 text-ink-50' : 'bg-ink-700 text-ink-300',
                        )}
                      >
                        {i + 1}
                      </span>
                      <div
                        className="h-3 w-3 rounded-sm"
                        style={{ background: MARKET_COLORS[row.market] }}
                      />
                      <span className={cn('font-medium', i === 0 ? 'text-azzurro-200' : 'text-ink-200')}>
                        {MARKET_LABELS[row.market]}
                      </span>
                    </div>
                    <span className="font-display text-xl numeral tabular-nums text-ink-100">
                      {row.score.toFixed(2)}
                    </span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="mt-4 rounded-lg border border-azzurro-500/30 bg-azzurro-500/5 p-3 text-sm text-azzurro-200">
              <strong className="font-semibold">Winner:</strong> {MARKET_LABELS[winner]}
              {preset === 'operator' && winner === 'italy' && ' — operator lens confirms Italy'}
              {preset === 'investor' && winner === 'uae' && ' — investor lens prefers UAE (larger TAM + growth)'}
              {preset === 'cfo' && ' — finance lens: close race, depends on capital stack bias'}
              {preset === 'bc1' && ' — default case-brief weights'}
            </div>
          </div>
        </div>

        {/* Radar chart */}
        <div className="rounded-xl border border-ink-700 bg-ink-900/40 p-6">
          <div className="mb-2 text-xs uppercase tracking-[0.2em] text-azzurro-400">
            Market strength profile (1-5 per criterion)
          </div>
          <p className="mb-4 text-sm text-ink-400">
            Each market scored against the 5 evaluation criteria. The <strong className="text-ink-200">shape</strong> matters more than any single axis.
          </p>
          <ResponsiveContainer width="100%" height={400}>
            <RadarChart data={radarData} margin={{ top: 20, right: 30, bottom: 20, left: 30 }}>
              <PolarGrid stroke="#2e2e36" />
              <PolarAngleAxis
                dataKey="criterion"
                tick={{ fill: '#9b9ba3', fontSize: 11, fontFamily: 'Inter' }}
              />
              <PolarRadiusAxis
                domain={[0, 5]}
                tick={{ fill: '#6b6b75', fontSize: 10 }}
                axisLine={false}
              />
              {MARKETS.map((m) => (
                <Radar
                  key={m}
                  name={MARKET_LABELS[m]}
                  dataKey={MARKET_LABELS[m]}
                  stroke={MARKET_COLORS[m]}
                  fill={MARKET_COLORS[m]}
                  fillOpacity={m === winner ? 0.3 : 0.08}
                  strokeWidth={m === winner ? 2.5 : 1.5}
                />
              ))}
              <Legend wrapperStyle={{ fontSize: 12, fontFamily: 'Inter', color: '#c8c8cf' }} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </Section>
  )
}
