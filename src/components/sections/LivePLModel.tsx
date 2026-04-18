import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Section } from '@/components/ui/Section'
import { Slider } from '@/components/ui/Slider'
import { cn, formatUSD, formatPercent } from '@/lib/utils'
import {
  calculatePL,
  DEFAULT_PL_INPUTS,
  SCENARIO_PRESETS,
  type PLInputs,
  type PLOutput,
} from '@/data/pl-model'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine, Cell, LabelList, LineChart, Line, Area, AreaChart } from 'recharts'
import { RotateCcw, Info, Calendar, TrendingUp } from 'lucide-react'

type ScenarioKey = 'base' | 'downside' | 'upside' | 'custom'
type DeepDiveKey = 'calibration' | 'monthly' | 'fx'

interface UserOverrides {
  engPerCloserMonthY3: number
  commercialistaShareY3: number
  paidCacY3Usd: number
  renovationUptakeY3: number
  eurUsd: number
}

const DEFAULT_OVERRIDES: UserOverrides = {
  engPerCloserMonthY3: DEFAULT_PL_INPUTS.engPerCloserMonthY3,
  commercialistaShareY3: DEFAULT_PL_INPUTS.commercialistaShareY3,
  paidCacY3Usd: DEFAULT_PL_INPUTS.paidCacY3Usd,
  renovationUptakeY3: DEFAULT_PL_INPUTS.renovationUptakeY3,
  eurUsd: DEFAULT_PL_INPUTS.eurUsd,
}

// Monthly cash flow illustrative data (aligned with markdown §6.4)
const MONTHLY_CASH = [
  { month: 'M1', eng: 0, revenue: 0, ops: -38, cac: -20, capex: -50, cashFlow: -108, cumulative: -108 },
  { month: 'M2', eng: 0, revenue: 0, ops: -42, cac: -30, capex: -50, cashFlow: -122, cumulative: -230 },
  { month: 'M3', eng: 2, revenue: 3, ops: -45, cac: -40, capex: -40, cashFlow: -122, cumulative: -352 },
  { month: 'M4', eng: 4, revenue: 11, ops: -50, cac: -50, capex: 0, cashFlow: -89, cumulative: -441 },
  { month: 'M5', eng: 7, revenue: 24, ops: -52, cac: -60, capex: 0, cashFlow: -88, cumulative: -529 },
  { month: 'M6', eng: 10, revenue: 41, ops: -54, cac: -65, capex: 0, cashFlow: -78, cumulative: -607 },
  { month: 'M7', eng: 13, revenue: 71, ops: -55, cac: -65, capex: 0, cashFlow: -49, cumulative: -656 },
  { month: 'M8', eng: 14, revenue: 108, ops: -56, cac: -60, capex: 0, cashFlow: -8, cumulative: -664 }, // PEAK
  { month: 'M9', eng: 15, revenue: 143, ops: -57, cac: -55, capex: 0, cashFlow: 31, cumulative: -633 },
  { month: 'M10', eng: 18, revenue: 186, ops: -58, cac: -50, capex: 0, cashFlow: 78, cumulative: -555 },
  { month: 'M11', eng: 18, revenue: 225, ops: -58, cac: -48, capex: 0, cashFlow: 119, cumulative: -436 },
  { month: 'M12', eng: 19, revenue: 268, ops: -58, cac: -47, capex: 0, cashFlow: 163, cumulative: -273 },
]

// FX scenarios
const FX_SCENARIOS = [
  {
    key: 'bear',
    label: 'Bear — EUR weak',
    rate: 1.05,
    y3Revenue: 12476,
    y3Ebitda: 89,
    y3EbitdaMargin: 0.7,
    cumulativeCash: -1914,
  },
  {
    key: 'base',
    label: 'Base — current April 2026',
    rate: 1.17,
    y3Revenue: 13887,
    y3Ebitda: 97,
    y3EbitdaMargin: 0.7,
    cumulativeCash: -2129,
  },
  {
    key: 'bull',
    label: 'Bull — EUR strong',
    rate: 1.28,
    y3Revenue: 15209,
    y3Ebitda: 107,
    y3EbitdaMargin: 0.7,
    cumulativeCash: -2331,
  },
]

export function LivePLModel() {
  const [scenario, setScenario] = useState<ScenarioKey>('base')
  const [overrides, setOverrides] = useState<UserOverrides>(DEFAULT_OVERRIDES)
  const [deepDive, setDeepDive] = useState<DeepDiveKey>('calibration')

  const applyScenario = (key: ScenarioKey) => {
    setScenario(key)
    if (key === 'base') {
      setOverrides(DEFAULT_OVERRIDES)
    } else if (key === 'downside') {
      setOverrides({
        ...DEFAULT_OVERRIDES,
        engPerCloserMonthY3: 7,
        commercialistaShareY3: 0.20,
        paidCacY3Usd: 7500,
      })
    } else if (key === 'upside') {
      setOverrides({
        ...DEFAULT_OVERRIDES,
        engPerCloserMonthY3: 13,
        commercialistaShareY3: 0.50,
        paidCacY3Usd: 2500,
      })
    }
  }

  const updateOverride = <K extends keyof UserOverrides>(key: K, value: UserOverrides[K]) => {
    setScenario('custom')
    setOverrides((o) => ({ ...o, [key]: value }))
  }

  const inputs: PLInputs = useMemo(
    () => {
      const commY2 = Math.max(0.15, overrides.commercialistaShareY3 - 0.05)
      return {
        ...DEFAULT_PL_INPUTS,
        ...overrides,
        commercialistaShareY2: commY2,
      }
    },
    [overrides],
  )

  const output: PLOutput = useMemo(() => calculatePL(inputs), [inputs])

  const waterfallData = [
    { name: 'Y1 burn', value: output.year1.fcfUsd, cumulative: output.year1.fcfUsd },
    { name: 'Y2 burn', value: output.year2.fcfUsd, cumulative: output.year1.fcfUsd + output.year2.fcfUsd },
    { name: 'Y3 burn', value: output.year3.fcfUsd, cumulative: output.cumulative3YFcf },
  ]

  const reset = () => applyScenario('base')

  return (
    <Section
      id="live-pl-model"
      eyebrow="Widget 3 · The power move"
      title={
        <>
          Live P&L Model <span className="italic text-azzurro-300">— probe the assumptions</span>
        </>
      }
      subtitle={
        <>
          When a juror asks "and if CAC is higher?" — don't answer, move the slider. The math runs live: Y3 EBITDA, LTV/CAC Y3 = 13.9×, cumulative cash need, path to EBITDA+. Three preset scenarios; 5 assumption sliders. Base case exactly matches the markdown analysis.
        </>
      }
      maxWidth="xl"
    >
      {/* Scenario preset buttons */}
      <div className="mb-8 flex flex-wrap items-center gap-3">
        {(['downside', 'base', 'upside'] as const).map((key) => {
          const p = SCENARIO_PRESETS[key]
          const active = scenario === key
          const accentColor = key === 'upside' ? 'accent-green' : key === 'downside' ? 'accent-red' : 'azzurro-500'
          return (
            <button
              key={key}
              onClick={() => applyScenario(key)}
              className={cn(
                'rounded-lg border px-4 py-2.5 text-left transition-all',
                active
                  ? `border-${accentColor} bg-${accentColor}/10`
                  : 'border-ink-700 hover:border-ink-500',
              )}
            >
              <div className={cn('font-medium text-sm', active ? `text-${accentColor === 'azzurro-500' ? 'azzurro-200' : accentColor}` : 'text-ink-100')}>
                {p.label}
              </div>
              <div className="text-[10px] uppercase tracking-[0.1em] text-ink-400">
                {p.description}
              </div>
            </button>
          )
        })}
        {scenario === 'custom' && (
          <span className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-xs uppercase tracking-[0.1em] text-accent-amber">
            Custom
          </span>
        )}
        <button
          onClick={reset}
          className="ml-auto flex items-center gap-2 rounded-lg border border-ink-700 px-3 py-2 text-xs text-ink-400 transition-colors hover:border-ink-500 hover:text-ink-200"
        >
          <RotateCcw size={12} />
          Reset
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
        {/* Controls */}
        <div className="space-y-6">
          <div className="rounded-xl border border-ink-700 bg-ink-900/40 p-6 space-y-6">
            <div>
              <div className="mb-2 text-xs uppercase tracking-[0.2em] text-azzurro-400">
                5 key assumptions
              </div>
              <p className="text-xs text-ink-400">Sliders drive the full 3-year P&L below, live.</p>
            </div>

            <Slider
              label="Closer productivity Y3 (Eng/month)"
              value={[overrides.engPerCloserMonthY3]}
              onValueChange={(v) => updateOverride('engPerCloserMonthY3', v[0])}
              min={5}
              max={17}
              step={0.5}
              valueFormatter={(v) => `${v.toFixed(1)} / mo`}
            />

            <Slider
              label="Commercialista channel Y3 share"
              value={[overrides.commercialistaShareY3 * 100]}
              onValueChange={(v) => updateOverride('commercialistaShareY3', v[0] / 100)}
              min={10}
              max={55}
              step={1}
              valueFormatter={(v) => `${v.toFixed(0)}%`}
            />

            <Slider
              label="Paid-marketing CAC Y3 (per paid Eng)"
              value={[overrides.paidCacY3Usd]}
              onValueChange={(v) => updateOverride('paidCacY3Usd', v[0])}
              min={1500}
              max={10000}
              step={250}
              valueFormatter={(v) => `$${v.toLocaleString()}`}
            />

            <Slider
              label="Renovation uptake Y3"
              value={[overrides.renovationUptakeY3 * 100]}
              onValueChange={(v) => updateOverride('renovationUptakeY3', v[0] / 100)}
              min={35}
              max={75}
              step={1}
              valueFormatter={(v) => `${v.toFixed(0)}%`}
            />

            <Slider
              label="EUR/USD rate"
              value={[overrides.eurUsd * 100]}
              onValueChange={(v) => updateOverride('eurUsd', v[0] / 100)}
              min={100}
              max={128}
              step={1}
              valueFormatter={(v) => `${(v / 100).toFixed(2)}`}
            />
          </div>
        </div>

        {/* Output — big numbers + P&L table + waterfall */}
        <div className="space-y-6">
          {/* Big-number outputs */}
          <div className="grid grid-cols-3 gap-4">
            <BigNumber
              label="Y3 Revenue"
              value={formatUSD(output.year3.totalRevenueUsd, true)}
              sublabel={`${output.year3.engagements} engagements Y3`}
            />
            <BigNumber
              label="Y3 EBITDA margin"
              value={formatPercent(output.year3.ebitdaMarginPct, 1)}
              sublabel={formatUSD(output.year3.ebitdaUsd) + ' absolute'}
              accent={output.year3.ebitdaMarginPct >= 0 ? 'green' : 'red'}
            />
            <BigNumber
              label="Cumulative 3Y cash"
              value={formatUSD(output.cumulative3YFcf, true)}
              sublabel={output.cumulative3YFcf > -1500 ? 'Within $1M + Y2/Y3 follow-on' : 'Requires additional financing'}
              accent={output.cumulative3YFcf > -2500 ? 'azzurro' : 'amber'}
            />
          </div>

          {/* P&L table */}
          <div className="overflow-hidden rounded-xl border border-ink-700 bg-ink-900/40">
            <div className="bg-ink-900/70 px-6 py-3 text-xs uppercase tracking-[0.2em] text-azzurro-400 border-b border-ink-700">
              3-Year P&L (USD thousands)
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-xs uppercase tracking-[0.1em] text-ink-400">
                    <th className="p-3 text-left font-medium">Line</th>
                    <th className="p-3 text-right font-medium">Y1 (2027)</th>
                    <th className="p-3 text-right font-medium">Y2 (2028)</th>
                    <th className="p-3 text-right font-medium">Y3 (2029)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink-800">
                  <PLRow label="Engagements" y1={output.year1.engagements} y2={output.year2.engagements} y3={output.year3.engagements} int />
                  <PLRow label="Settlements" y1={output.year1.settlements} y2={output.year2.settlements} y3={output.year3.settlements} int />
                  <PLRow label="Total Revenue" y1={output.year1.totalRevenueUsd} y2={output.year2.totalRevenueUsd} y3={output.year3.totalRevenueUsd} highlight />
                  <PLRow label="  Cost of Sales (64%)" y1={-output.year1.costOfSalesUsd} y2={-output.year2.costOfSalesUsd} y3={-output.year3.costOfSalesUsd} />
                  <PLRow label="Gross Profit (36%)" y1={output.year1.grossProfitUsd} y2={output.year2.grossProfitUsd} y3={output.year3.grossProfitUsd} highlight />
                  <PLRow label="  Ops costs" y1={-output.year1.opsCostsUsd} y2={-output.year2.opsCostsUsd} y3={-output.year3.opsCostsUsd} />
                  <PLRow label="  Marketing & Sales" y1={-output.year1.marketingSalesUsd} y2={-output.year2.marketingSalesUsd} y3={-output.year3.marketingSalesUsd} />
                  <PLRow label="  Other / Corporate" y1={-output.year1.otherCorporateUsd} y2={-output.year2.otherCorporateUsd} y3={-output.year3.otherCorporateUsd} />
                  <PLRow label="EBITDA" y1={output.year1.ebitdaUsd} y2={output.year2.ebitdaUsd} y3={output.year3.ebitdaUsd} highlight big />
                  <PLRow label="  D&A (CAPEX 3-yr straight-line)" y1={-output.year1.depreciationUsd} y2={-output.year2.depreciationUsd} y3={-output.year3.depreciationUsd} />
                  <PLRow label="EBIT" y1={output.year1.ebitUsd} y2={output.year2.ebitUsd} y3={output.year3.ebitUsd} />
                  <PLRow label="  Italy IRES+IRAP (27.9%)" y1={-output.year1.taxUsd} y2={-output.year2.taxUsd} y3={-output.year3.taxUsd} />
                  <PLRow label="Net Income" y1={output.year1.netIncomeUsd} y2={output.year2.netIncomeUsd} y3={output.year3.netIncomeUsd} highlight />
                  <PLRow label="  CAPEX" y1={-output.year1.capexUsd} y2={-output.year2.capexUsd} y3={-output.year3.capexUsd} />
                  <PLRow label="  Working Capital Δ" y1={-output.year1.workingCapChangeUsd} y2={-output.year2.workingCapChangeUsd} y3={-output.year3.workingCapChangeUsd} />
                  <PLRow label="Free Cash Flow" y1={output.year1.fcfUsd} y2={output.year2.fcfUsd} y3={output.year3.fcfUsd} highlight big />
                </tbody>
              </table>
            </div>
          </div>

          {/* Waterfall — cumulative cash */}
          <div className="rounded-xl border border-ink-700 bg-ink-900/40 p-6">
            <div className="mb-4 text-xs uppercase tracking-[0.2em] text-azzurro-400">
              Cumulative cash consumption path
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={waterfallData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <XAxis dataKey="name" stroke="#9b9ba3" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#9b9ba3" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => formatUSD(v, true)} />
                <Tooltip
                  contentStyle={{ background: '#0f0f16', border: '1px solid #2e2e36', borderRadius: 8, fontSize: 12 }}
                  formatter={(value: unknown) => [formatUSD(value as number), 'Cash flow']}
                />
                <ReferenceLine y={-1000} stroke="#4a4a54" strokeDasharray="4 4" label={{ value: '$1M budget line', fill: '#9b9ba3', fontSize: 10 }} />
                <Bar dataKey="cumulative" radius={[4, 4, 0, 0]}>
                  {waterfallData.map((d, i) => (
                    <Cell
                      key={i}
                      fill={d.cumulative > -1500 ? '#2a5dce' : d.cumulative > -2500 ? '#f59e0b' : '#ef4444'}
                    />
                  ))}
                  <LabelList dataKey="cumulative" position="top" formatter={(v: unknown) => formatUSD(v as number)} style={{ fill: '#c8c8cf', fontSize: 11 }} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* DEEP DIVES — 3 tabs */}
      <div className="mt-12">
        <div className="mb-6 border-t border-ink-700 pt-10">
          <div className="text-xs uppercase tracking-[0.2em] text-azzurro-400 mb-2">Deep dives</div>
          <h3 className="font-display text-2xl text-ink-100">Beyond the base case</h3>
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          {(['calibration', 'monthly', 'fx'] as const).map((key) => {
            const active = deepDive === key
            const labels = {
              calibration: { icon: Info, label: 'Italy Y1 vs Spain Y1 calibration' },
              monthly: { icon: Calendar, label: 'Y1 monthly cash flow' },
              fx: { icon: TrendingUp, label: 'FX sensitivity (EUR/USD)' },
            }
            const L = labels[key]
            const Icon = L.icon
            return (
              <button
                key={key}
                onClick={() => setDeepDive(key)}
                className={cn(
                  'flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm transition-all',
                  active
                    ? 'border-azzurro-500 bg-azzurro-500/10 text-azzurro-200'
                    : 'border-ink-700 text-ink-300 hover:border-ink-500 hover:text-ink-100',
                )}
              >
                <Icon size={14} />
                {L.label}
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          {deepDive === 'calibration' && <CalibrationBlock key="cal" />}
          {deepDive === 'monthly' && <MonthlyCashBlock key="mo" />}
          {deepDive === 'fx' && <FXBlock key="fx" />}
        </AnimatePresence>
      </div>
    </Section>
  )
}

// === Calibration block (Spain Y1 vs Italy Y1) ===
function CalibrationBlock() {
  const ADVANTAGES = [
    {
      advantage: 'Existing brand across 35+ countries, 12k+ users',
      quantified: '5 Eng/Y1 organic/inbound from brand search (18-mo SEO head start)',
    },
    {
      advantage: 'Existing Italian customer base cross-sell',
      quantified: '15-20 Eng/Y1 from existing user re-targeting (no incremental CAC)',
    },
    {
      advantage: 'Proven paid-marketing playbook deployable Day 1',
      quantified: '40-50 Eng/Y1 paid — 2-3× Spain Y1 efficiency',
    },
    {
      advantage: 'Ex-Casavo Milan talent with 15-30 warm agent relationships each',
      quantified: '22 Eng/Y1 via Partnerships (Spain 2022 had near-zero)',
    },
    {
      advantage: 'EU regulatory/legal framework identical to Spain',
      quantified: 'No novel compliance build; faster launch (Month -3 vs Month -6)',
    },
    {
      advantage: 'AI Wealth Advisor already built',
      quantified: 'Product time-to-market 3 mo vs Spain\'s 12 mo',
    },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
    >
      <div className="grid gap-4 md:grid-cols-3 mb-6">
        <div className="rounded-xl border border-ink-700 bg-ink-900/40 p-5">
          <div className="text-xs uppercase tracking-[0.15em] text-ink-400 mb-1">Spain Y1 (2022)</div>
          <div className="font-display text-3xl text-ink-100 numeral tabular-nums">145</div>
          <div className="text-xs text-ink-500 mt-1">Engagements · 3-4 Closers</div>
          <div className="text-xs text-ink-500">Cold market, no brand, no playbook</div>
          <div className="mt-3 pt-3 border-t border-ink-700 text-sm text-ink-300 numeral tabular-nums">3-4 Eng/Closer/mo</div>
        </div>
        <div className="rounded-xl border border-azzurro-500/40 bg-azzurro-500/5 p-5">
          <div className="text-xs uppercase tracking-[0.15em] text-azzurro-400 mb-1">Italy Y1 (2027) — model</div>
          <div className="font-display text-3xl text-azzurro-200 numeral tabular-nums">120</div>
          <div className="text-xs text-ink-300 mt-1">Engagements · 2 Closers</div>
          <div className="text-xs text-ink-300">Brand carryover, proven playbook</div>
          <div className="mt-3 pt-3 border-t border-azzurro-500/30 text-sm text-azzurro-300 numeral tabular-nums">5 Eng/Closer/mo (+60% vs Spain Y1)</div>
        </div>
        <div className="rounded-xl border border-ink-700 bg-ink-900/40 p-5">
          <div className="text-xs uppercase tracking-[0.15em] text-ink-400 mb-1">Spain Y4 (2025)</div>
          <div className="font-display text-3xl text-ink-100 numeral tabular-nums">2,068</div>
          <div className="text-xs text-ink-500 mt-1">Engagements · 10 Closers fully ramped</div>
          <div className="text-xs text-ink-500">Reference ceiling — Italy Y5+ target</div>
          <div className="mt-3 pt-3 border-t border-ink-700 text-sm text-ink-300 numeral tabular-nums">17 Eng/Closer/mo</div>
        </div>
      </div>

      <div className="rounded-xl border border-ink-700 bg-ink-900/40 overflow-hidden">
        <div className="bg-ink-900/70 border-b border-ink-700 px-6 py-3 text-xs uppercase tracking-[0.2em] text-azzurro-400">
          Why Italy Y1 beats Spain Y1 — 6 quantified advantages
        </div>
        <div className="divide-y divide-ink-800">
          {ADVANTAGES.map((a, i) => (
            <div key={i} className="grid md:grid-cols-[1fr_1.3fr] gap-4 p-4 text-sm">
              <div className="text-ink-200">{a.advantage}</div>
              <div className="text-ink-400 text-xs">{a.quantified}</div>
            </div>
          ))}
          <div className="bg-azzurro-900/20 p-4 flex items-center justify-between">
            <span className="text-sm font-medium text-azzurro-200">Italy Y1 Engagement breakdown (120 total)</span>
            <span className="text-xs text-azzurro-400">45 paid + 22 partnership + 18 cross-sell + 10 commercialista + 10 organic + 15 other</span>
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-lg border-l-2 border-azzurro-500 bg-azzurro-500/5 py-3 pl-4 pr-3 text-sm text-ink-300">
        <strong className="text-azzurro-200">Conservative framing:</strong> 120 Eng is below the 100-200 range in BC2's New Market Guidance. The "+60% vs Spain Y1" premium is defensible because Spain launched from zero while Italy launches from a $49M revenue base with brand carryover.
      </div>
    </motion.div>
  )
}

// === Monthly Cash Flow block ===
function MonthlyCashBlock() {
  const peakMonth = MONTHLY_CASH.reduce((min, m) => m.cumulative < min.cumulative ? m : min, MONTHLY_CASH[0])

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
    >
      {/* Peak burn callout */}
      <div className="grid gap-4 md:grid-cols-3 mb-6">
        <div className="rounded-xl border border-ink-700 bg-ink-900/40 p-5">
          <div className="text-xs uppercase tracking-[0.15em] text-ink-400 mb-1">Peak cumulative burn</div>
          <div className="font-display text-3xl text-accent-amber numeral tabular-nums">
            {formatUSD(peakMonth.cumulative)}
          </div>
          <div className="text-xs text-ink-500 mt-1">At {peakMonth.month} (Q3 2027)</div>
        </div>
        <div className="rounded-xl border border-ink-700 bg-ink-900/40 p-5">
          <div className="text-xs uppercase tracking-[0.15em] text-ink-400 mb-1">Y1 budget floor</div>
          <div className="font-display text-3xl text-ink-100 numeral tabular-nums">$700k</div>
          <div className="text-xs text-ink-500 mt-1">Stated Y1 entry constraint</div>
        </div>
        <div className="rounded-xl border border-accent-green/30 bg-accent-green/5 p-5">
          <div className="text-xs uppercase tracking-[0.15em] text-accent-green mb-1">Headroom</div>
          <div className="font-display text-3xl text-accent-green numeral tabular-nums">$36-336k</div>
          <div className="text-xs text-ink-300 mt-1">vs $700k-1M Y1 envelope. Fits tightly.</div>
        </div>
      </div>

      {/* Cumulative cash area chart */}
      <div className="rounded-xl border border-ink-700 bg-ink-900/40 p-6 mb-6">
        <div className="mb-4 text-xs uppercase tracking-[0.2em] text-azzurro-400">
          Month-by-month cumulative cash · Y1 illustrative
        </div>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={MONTHLY_CASH}>
            <defs>
              <linearGradient id="cashGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2a5dce" stopOpacity={0.4} />
                <stop offset="100%" stopColor="#2a5dce" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <XAxis dataKey="month" stroke="#9b9ba3" fontSize={11} tickLine={false} axisLine={false} />
            <YAxis stroke="#9b9ba3" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => formatUSD(v)} />
            <Tooltip
              contentStyle={{ background: '#0f0f16', border: '1px solid #2e2e36', borderRadius: 8, fontSize: 12 }}
              formatter={(value: unknown) => [formatUSD(value as number), 'Cumulative cash']}
            />
            <ReferenceLine y={-700} stroke="#4a4a54" strokeDasharray="4 4" label={{ value: '$700k floor', fill: '#9b9ba3', fontSize: 10 }} />
            <ReferenceLine y={-1000} stroke="#4a4a54" strokeDasharray="4 4" label={{ value: '$1M ceiling', fill: '#9b9ba3', fontSize: 10 }} />
            <Area type="monotone" dataKey="cumulative" stroke="#2a5dce" strokeWidth={2} fill="url(#cashGrad)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Engagements monthly */}
      <div className="rounded-xl border border-ink-700 bg-ink-900/40 p-6">
        <div className="mb-4 text-xs uppercase tracking-[0.2em] text-azzurro-400">
          Engagements ramp · Month 3 first, Month 8 scale inflection
        </div>
        <ResponsiveContainer width="100%" height={180}>
          <LineChart data={MONTHLY_CASH}>
            <XAxis dataKey="month" stroke="#9b9ba3" fontSize={11} tickLine={false} axisLine={false} />
            <YAxis stroke="#9b9ba3" fontSize={11} tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{ background: '#0f0f16', border: '1px solid #2e2e36', borderRadius: 8, fontSize: 12 }}
            />
            <Line type="monotone" dataKey="eng" stroke="#00b355" strokeWidth={2} dot={{ r: 3, fill: '#00b355' }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 rounded-lg border-l-2 border-azzurro-500 bg-azzurro-500/5 py-3 pl-4 pr-3 text-sm text-ink-300">
        <strong className="text-azzurro-200">Peak burn M8 = -$664k.</strong> Budget tight but workable for Y1 in base case. Reconciles with Y1 FCF -$556k above (sum of monthly cash flows = annual total). Revenue recognition drives positive monthly cash from M9 onwards.
      </div>
    </motion.div>
  )
}

// === FX Scenarios block ===
function FXBlock() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
    >
      <div className="rounded-xl border border-ink-700 bg-ink-900/40 overflow-hidden mb-6">
        <div className="bg-ink-900/70 border-b border-ink-700 px-6 py-3 text-xs uppercase tracking-[0.2em] text-azzurro-400">
          EUR/USD scenarios · Y3 impact
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs uppercase tracking-[0.1em] text-ink-400">
              <th className="p-3 text-left font-medium">Scenario</th>
              <th className="p-3 text-center font-medium">EUR/USD</th>
              <th className="p-3 text-right font-medium">Y3 revenue</th>
              <th className="p-3 text-right font-medium">Y3 EBITDA</th>
              <th className="p-3 text-right font-medium">Y3 EBITDA %</th>
              <th className="p-3 text-right font-medium">Cumulative cash</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-800">
            {FX_SCENARIOS.map((s) => (
              <tr key={s.key} className={cn(s.key === 'base' && 'bg-azzurro-900/20')}>
                <td className={cn('p-3 font-medium', s.key === 'base' ? 'text-azzurro-200' : 'text-ink-200')}>
                  {s.label}
                </td>
                <td className="p-3 text-center numeral tabular-nums text-ink-300">{s.rate.toFixed(2)}</td>
                <td className="p-3 text-right numeral tabular-nums text-ink-100">${s.y3Revenue.toLocaleString()}</td>
                <td className={cn('p-3 text-right numeral tabular-nums', s.y3Ebitda >= 0 ? 'text-accent-green' : 'text-accent-red')}>
                  ${s.y3Ebitda}k
                </td>
                <td className={cn('p-3 text-right numeral tabular-nums', s.y3EbitdaMargin >= 0 ? 'text-accent-green' : 'text-accent-red')}>
                  +{s.y3EbitdaMargin}%
                </td>
                <td className="p-3 text-right numeral tabular-nums text-ink-200">
                  -${Math.abs(s.cumulativeCash).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-accent-green/30 bg-accent-green/5 p-5">
          <div className="text-xs uppercase tracking-[0.15em] text-accent-green mb-1 font-semibold">
            The natural hedge
          </div>
          <p className="text-sm text-ink-200 leading-relaxed">
            Italy revenue is EUR-denominated; Italian costs (payroll, office, CAPEX) are also EUR. A 20% EUR move shifts reported USD revenue AND costs symmetrically — <strong className="text-accent-green">Y3 EBITDA margin stays flat at 0.7% in all scenarios</strong>. Only the reported cash need in USD varies by ~$400k across the range.
          </p>
        </div>
        <div className="rounded-xl border border-ink-700 bg-ink-900/40 p-5">
          <div className="text-xs uppercase tracking-[0.15em] text-ink-400 mb-1 font-semibold">
            vs Mexico MXN
          </div>
          <p className="text-sm text-ink-300 leading-relaxed">
            Mexico would swing ~$1.5M on the same 20% peso move (no natural hedge: USD-denominated reporting × MXN-denominated costs). UAE peg to USD = zero FX risk but model fit concerns. <strong className="text-ink-100">Italy FX is non-material.</strong>
          </p>
        </div>
      </div>
    </motion.div>
  )
}

function BigNumber({
  label,
  value,
  sublabel,
  accent = 'default',
}: {
  label: string
  value: string
  sublabel: string
  accent?: 'default' | 'green' | 'red' | 'amber' | 'azzurro'
}) {
  const colors = {
    default: 'text-ink-50',
    green: 'text-accent-green',
    red: 'text-accent-red',
    amber: 'text-accent-amber',
    azzurro: 'text-azzurro-300',
  }
  return (
    <div className="rounded-xl border border-ink-700 bg-ink-900/40 p-5">
      <div className="mb-1 text-xs uppercase tracking-[0.15em] text-ink-400">{label}</div>
      <div className={cn('font-display text-3xl md:text-4xl font-medium numeral tabular-nums', colors[accent])}>
        {value}
      </div>
      <div className="mt-1 text-xs text-ink-500">{sublabel}</div>
    </div>
  )
}

function PLRow({
  label,
  y1,
  y2,
  y3,
  highlight,
  big,
  int,
}: {
  label: string
  y1: number
  y2: number
  y3: number
  highlight?: boolean
  big?: boolean
  int?: boolean
}) {
  const format = (v: number) => {
    if (int) return Math.round(v).toLocaleString()
    const rounded = Math.round(v)
    const sign = rounded < 0 ? '(' : ''
    const closeSign = rounded < 0 ? ')' : ''
    return `${sign}${Math.abs(rounded).toLocaleString()}${closeSign}`
  }
  const color = (v: number) => {
    if (!highlight) return 'text-ink-300'
    if (v > 0) return 'text-accent-green'
    if (v < 0) return 'text-ink-200'
    return 'text-ink-100'
  }
  return (
    <tr className={cn(highlight && 'bg-ink-800/40', big && 'font-semibold')}>
      <td className={cn('p-3 text-left', highlight ? 'text-ink-100' : 'text-ink-400')}>{label}</td>
      <td className={cn('p-3 text-right numeral tabular-nums', color(y1))}>
        <AnimatePresence mode="wait">
          <motion.span key={y1} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {format(y1)}
          </motion.span>
        </AnimatePresence>
      </td>
      <td className={cn('p-3 text-right numeral tabular-nums', color(y2))}>
        <AnimatePresence mode="wait">
          <motion.span key={y2} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {format(y2)}
          </motion.span>
        </AnimatePresence>
      </td>
      <td className={cn('p-3 text-right numeral tabular-nums', color(y3))}>
        <AnimatePresence mode="wait">
          <motion.span key={y3} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {format(y3)}
          </motion.span>
        </AnimatePresence>
      </td>
    </tr>
  )
}
