import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Section } from '@/components/ui/Section'
import { ITALY_CITIES, type CityData } from '@/data/cities'
import { cn } from '@/lib/utils'
import { CheckCircle2, XCircle, AlertCircle } from 'lucide-react'

const COMPETITION_LABEL: Record<CityData['proptechCompetition'], string> = {
  'very-low': 'Vacuum',
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  'very-high': 'Very High',
}

const TECH_HUB_LABEL: Record<CityData['techHub'], string> = {
  weak: 'Weak',
  medium: 'Medium',
  strong: 'Strong',
  'very-strong': 'Very Strong',
}

const CLUSTER_LABEL: Record<CityData['affluentCluster'], string> = {
  low: 'Low',
  'low-medium': 'Low-Medium',
  medium: 'Medium',
  high: 'High',
  'very-high': 'Very High',
}

export function CityComparator() {
  const [selected, setSelected] = useState<string>('turin')
  const selectedCity = ITALY_CITIES.find((c) => c.key === selected)!

  return (
    <Section
      id="city-comparator"
      eyebrow="Widget 2 · Interactive comparison"
      title={
        <>
          Turin wins. <span className="italic text-azzurro-300">Here's the data.</span>
        </>
      }
      subtitle="The consensus entry is Milan. Milan fails your yield threshold (5.32% vs 6% minimum) and the ticket exceeds the affluent ICP. Turin: 7.28% yield, €180-220k ticket, PropTech vacuum post-Casavo, 30% cheaper talent. Click each city to compare."
      maxWidth="xl"
    >
      {/* City selector cards */}
      <div className="mb-8 grid grid-cols-3 gap-3 md:grid-cols-6">
        {ITALY_CITIES.map((city) => {
          const active = selected === city.key
          const passes = city.yieldAvg >= 6
          return (
            <button
              key={city.key}
              onClick={() => setSelected(city.key)}
              className={cn(
                'group relative rounded-xl border px-3 py-4 text-left transition-all',
                active
                  ? 'border-azzurro-500 bg-azzurro-500/10'
                  : 'border-ink-700 bg-ink-900/40 hover:border-ink-500',
                city.isPrimary && !active && 'ring-1 ring-accent-green/40',
              )}
            >
              <div className="mb-1 flex items-center justify-between">
                <span className={cn('font-display text-lg', active ? 'text-azzurro-200' : 'text-ink-200')}>
                  {city.name}
                </span>
                {city.isPrimary && <span className="text-[9px] uppercase tracking-[0.1em] text-accent-green">HQ</span>}
              </div>
              <div className="flex items-center gap-1 text-xs">
                {passes ? (
                  <CheckCircle2 size={12} className="text-accent-green" />
                ) : (
                  <XCircle size={12} className="text-accent-red" />
                )}
                <span className="numeral tabular-nums text-ink-300">{city.yieldAvg.toFixed(2)}%</span>
              </div>
              <div className={cn(
                'mt-2 text-[10px] uppercase tracking-[0.1em]',
                active ? 'text-azzurro-300' : 'text-ink-500',
              )}>
                Score {city.compositeScore.toFixed(1)}
              </div>
            </button>
          )
        })}
      </div>

      {/* City detail panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedCity.key}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="rounded-xl border border-ink-700 bg-ink-900/40 p-8"
        >
          <div className="mb-6 flex items-end justify-between flex-wrap gap-4">
            <div>
              <div className="mb-1 text-xs uppercase tracking-[0.2em] text-azzurro-400">
                {selectedCity.isPrimary ? 'Recommended entry city' : 'Alternative considered'}
              </div>
              <h3 className="font-display text-4xl text-ink-50">{selectedCity.name}</h3>
            </div>
            <div className="flex items-center gap-4">
              <div>
                <div className="text-xs uppercase tracking-[0.1em] text-ink-400">Composite score</div>
                <div className={cn(
                  'font-display text-4xl numeral tabular-nums',
                  selectedCity.compositeScore >= 4 ? 'text-accent-green' : selectedCity.compositeScore >= 3.5 ? 'text-azzurro-300' : 'text-ink-300',
                )}>
                  {selectedCity.compositeScore.toFixed(1)}
                </div>
              </div>
              <div className="text-ink-500 text-4xl">/</div>
              <div className="text-ink-400 text-2xl numeral tabular-nums">5.0</div>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-4 mb-6">
            <Metric
              label="Gross rental yield"
              value={`${selectedCity.yieldAvg.toFixed(2)}%`}
              sub={`Range ${selectedCity.yieldRangeLow}–${selectedCity.yieldRangeHigh}%`}
              status={selectedCity.yieldAvg >= 6 ? 'pass' : 'fail'}
            />
            <Metric
              label="Investment-grade ticket"
              value={`€${selectedCity.ticketLow}-${selectedCity.ticketHigh}k`}
              sub="Affluent ICP €150-500k"
              status={selectedCity.ticketLow >= 150 && selectedCity.ticketHigh <= 500 ? 'pass' : 'warn'}
            />
            <Metric
              label="5-yr appreciation CAGR"
              value={`+${selectedCity.appreciation5yCagr}%`}
              sub="Target threshold 6%"
              status={selectedCity.appreciation5yCagr >= 6 ? 'pass' : 'fail'}
            />
            <Metric
              label="PropTech competition"
              value={COMPETITION_LABEL[selectedCity.proptechCompetition]}
              sub={selectedCity.proptechCompetition === 'very-low' ? 'Opportunity' : selectedCity.proptechCompetition === 'very-high' ? 'Crowded' : 'Workable'}
              status={selectedCity.proptechCompetition === 'very-low' || selectedCity.proptechCompetition === 'low' ? 'pass' : selectedCity.proptechCompetition === 'medium' ? 'warn' : 'fail'}
            />
            <Metric
              label="Closer OTE / month"
              value={`€${selectedCity.closerCostLow}-${selectedCity.closerCostHigh}k`}
              sub="Spain baseline €3-4k"
            />
            <Metric
              label="Office cost / sqm / yr"
              value={`€${selectedCity.officeCostPerSqm}`}
            />
            <Metric
              label="University population"
              value={`${selectedCity.universityPop}k`}
              sub={TECH_HUB_LABEL[selectedCity.techHub]}
            />
            <Metric
              label="Affluent cluster"
              value={CLUSTER_LABEL[selectedCity.affluentCluster]}
              sub={selectedCity.regionalReach ? 'Regional hub' : 'Local only'}
            />
          </div>

          <div className="rounded-lg border-l-2 border-azzurro-500 bg-azzurro-500/5 py-4 pl-6 pr-4">
            <p className="text-ink-200 leading-relaxed">{selectedCity.notes}</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </Section>
  )
}

function Metric({
  label,
  value,
  sub,
  status,
}: {
  label: string
  value: string
  sub?: string
  status?: 'pass' | 'fail' | 'warn'
}) {
  const statusConfig = {
    pass: { icon: CheckCircle2, color: 'text-accent-green' },
    fail: { icon: XCircle, color: 'text-accent-red' },
    warn: { icon: AlertCircle, color: 'text-accent-amber' },
  }
  const config = status ? statusConfig[status] : null
  const Icon = config?.icon

  return (
    <div>
      <div className="mb-1 flex items-center gap-1.5 text-[11px] uppercase tracking-[0.1em] text-ink-400">
        {Icon && <Icon size={12} className={config!.color} />}
        {label}
      </div>
      <div className="font-display text-2xl numeral tabular-nums text-ink-100">{value}</div>
      {sub && <div className="text-xs text-ink-500">{sub}</div>}
    </div>
  )
}
