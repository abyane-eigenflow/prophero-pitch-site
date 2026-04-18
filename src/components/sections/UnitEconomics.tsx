import { Section } from '@/components/ui/Section'
import { motion } from 'framer-motion'
import { calculateUnitEconomics, DEFAULT_PL_INPUTS } from '@/data/pl-model'
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell, LabelList } from 'recharts'

export function UnitEconomics() {
  const ue = calculateUnitEconomics(DEFAULT_PL_INPUTS, 3)

  const ltvBuildup = [
    { label: 'Property fee', value: Math.round(ue.propertyBuyingFeeEur), cumulative: Math.round(ue.propertyBuyingFeeEur), color: '#2a5dce' },
    { label: 'Renovation', value: Math.round(ue.renovationExpectedEur), cumulative: Math.round(ue.propertyBuyingFeeEur + ue.renovationExpectedEur), color: '#2a5dce' },
    { label: 'Furnishing', value: Math.round(ue.furnishingExpectedEur), cumulative: Math.round(ue.propertyBuyingFeeEur + ue.renovationExpectedEur + ue.furnishingExpectedEur), color: '#4a80ce' },
    { label: 'Subscription 5Y', value: Math.round(ue.subscriptionTotalEur), cumulative: Math.round(ue.propertyBuyingFeeEur + ue.renovationExpectedEur + ue.furnishingExpectedEur + ue.subscriptionTotalEur), color: '#009246' },
    { label: 'Mortgage 5Y', value: Math.round(ue.mortgageTotalEur), cumulative: Math.round(ue.ltvEur), color: '#00b355' },
  ]

  return (
    <Section
      id="unit-economics"
      eyebrow="Section 8 · Where the moat lives"
      title={
        <>
          Unit economics <span className="italic text-azzurro-300">beat your own group target</span>
        </>
      }
      subtitle="LTV €22k per Italy Y3 customer — 4-6× competitor brokerage LTV. LTV/CAC 13.9× at Y3 vs your group target of 9.3×. CAC payback <6 months. The structural moat: 4 revenue streams captured from one customer over 5+ years (buy + renovate + subscription + mortgage trailing); Casavo, Dove.it, and most PropTech competitors only monetize one vertical."
      maxWidth="xl"
    >
      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        {/* LTV build-up chart */}
        <div className="rounded-xl border border-ink-700 bg-ink-900/40 p-6">
          <div className="mb-4 text-xs uppercase tracking-[0.2em] text-azzurro-400">
            LTV build-up · Y3 cohort (€, 5-year)
          </div>
          <ResponsiveContainer width="100%" height={340}>
            <BarChart data={ltvBuildup} margin={{ top: 30, right: 20, left: 20, bottom: 5 }}>
              <XAxis
                dataKey="label"
                stroke="#9b9ba3"
                fontSize={11}
                fontFamily="Inter"
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="#9b9ba3"
                fontSize={11}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => `€${(v / 1000).toFixed(0)}k`}
              />
              <Tooltip
                contentStyle={{ background: '#0f0f16', border: '1px solid #2e2e36', borderRadius: 8, fontSize: 12 }}
                formatter={(value: unknown) => [`€${(value as number).toLocaleString()}`, 'Contribution']}
              />
              <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                {ltvBuildup.map((d, i) => (
                  <Cell key={i} fill={d.color} />
                ))}
                <LabelList dataKey="value" position="top" formatter={(v: unknown) => `€${((v as number) / 1000).toFixed(1)}k`} style={{ fill: '#c8c8cf', fontSize: 11 }} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-4 border-t border-ink-700 pt-4 flex items-center justify-between">
            <span className="text-sm text-ink-400">Total LTV Y3 cohort</span>
            <span className="font-display text-3xl numeral tabular-nums text-azzurro-300">
              €{Math.round(ue.ltvEur).toLocaleString()}
            </span>
          </div>
        </div>

        {/* Key ratios */}
        <div className="space-y-6">
          <RatioCard
            label="LTV / CAC Y3"
            value={`${ue.ltvCacY3.toFixed(1)}×`}
            benchmark="Your group target 9.3×"
            delta="+50% above target"
            isWin
          />
          <RatioCard
            label="CAC payback"
            value={`${ue.cacPaybackMonths.toFixed(1)} mo`}
            benchmark="SaaS/marketplace benchmark: 12-18 mo"
            delta="~10× faster than benchmark"
            isWin
          />
          <RatioCard
            label="Revenue verticals per customer"
            value="4"
            benchmark="Casavo, Dove.it: 1 vertical"
            delta="4× competitor LTV ceiling"
            isWin
          />
          <RatioCard
            label="Your Spain 2025 group LTV/CAC"
            value="4.6×"
            benchmark="Italy Y3 projected 13.9×"
            delta="Italy outperforms Spain at scale"
          />
        </div>
      </div>

      <motion.div
        className="mt-8 rounded-xl border border-accent-green/30 bg-accent-green/5 p-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="text-ink-200 leading-relaxed">
          <strong className="text-accent-green">The reconciliation:</strong> Y3 EBITDA margin is marginal (+0.7%) because Italy is still sub-scale at 43% of your Spain 2025 volume. But the underlying <strong className="text-ink-50">unit economics are extraordinary</strong> (LTV/CAC 13.9×, payback &lt;6 months). The scale story compounds: Y4-Y5 at 1,200+ Engagements produces 5-7% EBITDA margins — matching Spain — because the unit economics are already there, waiting for volume.
        </p>
      </motion.div>
    </Section>
  )
}

function RatioCard({
  label,
  value,
  benchmark,
  delta,
  isWin,
}: {
  label: string
  value: string
  benchmark: string
  delta: string
  isWin?: boolean
}) {
  return (
    <div className="rounded-xl border border-ink-700 bg-ink-900/40 p-5">
      <div className="mb-1 text-xs uppercase tracking-[0.15em] text-ink-400">{label}</div>
      <div className="font-display text-4xl numeral tabular-nums text-ink-50 leading-none mb-2">
        {value}
      </div>
      <div className="text-xs text-ink-500">{benchmark}</div>
      <div className={`mt-2 text-xs font-medium ${isWin ? 'text-accent-green' : 'text-azzurro-300'}`}>
        {delta}
      </div>
    </div>
  )
}
