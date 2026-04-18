import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ReferenceLine } from 'recharts'
import { motion } from 'framer-motion'

interface MarketData {
  name: string
  key: 'italy' | 'mexico' | 'uk' | 'uae'
  cashRequired: number // cumulative 3Y $M
  monthsToEbitdaPlus: number
  modelFit: number // 1-5
  y3Ebitda: number // % margin
  recommendation: 'primary' | 'secondary' | 'defer'
  note: string
}

const DATA: MarketData[] = [
  { name: 'Italy', key: 'italy', cashRequired: 2.13, monthsToEbitdaPlus: 28, modelFit: 5, y3Ebitda: 0.7, recommendation: 'primary', note: 'Recommended entry Q4-2026' },
  { name: 'UAE', key: 'uae', cashRequired: 2.20, monthsToEbitdaPlus: 24, modelFit: 2, y3Ebitda: -2.0, recommendation: 'secondary', note: 'Country 6 — 2028' },
  { name: 'Mexico', key: 'mexico', cashRequired: 2.50, monthsToEbitdaPlus: 36, modelFit: 3, y3Ebitda: -3.0, recommendation: 'defer', note: 'Defer — FX + tax drag' },
  { name: 'UK', key: 'uk', cashRequired: 3.50, monthsToEbitdaPlus: 48, modelFit: 2, y3Ebitda: -10, recommendation: 'defer', note: 'Defer — structural NO' },
]

const RECOMMENDATION_COLORS = {
  primary: '#2a5dce',
  secondary: '#4a4a54',
  defer: '#2e2e36',
}

export function KillerChart() {
  return (
    <div className="w-full">
      <div className="mb-8 grid grid-cols-4 gap-4">
        {DATA.map((market) => (
          <MarketCard key={market.key} data={market} />
        ))}
      </div>

      <div className="rounded-xl border border-ink-700 bg-ink-900/60 p-6">
        <h4 className="mb-1 font-display text-xl text-ink-100">Capital × Months to EBITDA+</h4>
        <p className="mb-6 text-sm text-ink-400">
          Italy requires less cash and a faster EBITDA+ path than UK; beats Mexico on timing; matches UAE on capital but wins on model fit.
        </p>

        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={DATA} margin={{ top: 10, right: 30, left: 10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2e2e36" />
            <XAxis
              dataKey="name"
              stroke="#9b9ba3"
              fontSize={13}
              fontFamily="Inter"
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#9b9ba3"
              fontSize={12}
              fontFamily="Inter"
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `$${v}M`}
              width={50}
            />
            <Tooltip
              contentStyle={{
                background: '#0f0f16',
                border: '1px solid #2e2e36',
                borderRadius: 8,
                fontSize: 12,
                fontFamily: 'Inter',
              }}
              labelStyle={{ color: '#f5f5f7' }}
              formatter={(value: unknown, _name: unknown, props: { payload?: MarketData }) => [
                `$${value}M cash · ${props.payload?.monthsToEbitdaPlus}mo to EBITDA+`,
                'Capital',
              ]}
            />
            <ReferenceLine y={2.13} stroke="#2a5dce" strokeDasharray="4 4" label={{ value: 'Italy baseline $2.13M', fill: '#2a5dce', fontSize: 11, position: 'right' }} />
            <Bar dataKey="cashRequired" radius={[6, 6, 0, 0]}>
              {DATA.map((entry) => (
                <Cell key={entry.key} fill={RECOMMENDATION_COLORS[entry.recommendation]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>

        <div className="mt-4 flex items-center justify-between text-xs text-ink-400">
          <span>Lower-left quadrant = faster path with less capital.</span>
          <span className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-2 w-2 rounded-full bg-azzurro-500" />
              Recommend
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-2 w-2 rounded-full bg-ink-500" />
              Country 6+
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-2 w-2 rounded-full bg-ink-700" />
              Defer
            </span>
          </span>
        </div>
      </div>
    </div>
  )
}

function MarketCard({ data }: { data: MarketData }) {
  const isWinner = data.recommendation === 'primary'
  return (
    <motion.div
      className={`relative rounded-xl border p-4 transition-all ${
        isWinner
          ? 'border-azzurro-500/50 bg-azzurro-900/20'
          : 'border-ink-700 bg-ink-900/40'
      }`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: DATA.indexOf(data) * 0.1 }}
    >
      <div className="flex items-center justify-between mb-2">
        <h5 className={`font-display text-lg ${isWinner ? 'text-azzurro-300' : 'text-ink-200'}`}>{data.name}</h5>
        {isWinner && <span className="text-[10px] uppercase tracking-[0.15em] text-azzurro-400">Winner</span>}
      </div>
      <div className="space-y-1.5 text-xs">
        <div className="flex justify-between">
          <span className="text-ink-400">Cash 3Y</span>
          <span className="numeral tabular-nums text-ink-100">${data.cashRequired}M</span>
        </div>
        <div className="flex justify-between">
          <span className="text-ink-400">Y3 EBITDA</span>
          <span className={`numeral tabular-nums ${data.y3Ebitda >= 0 ? 'text-accent-green' : 'text-accent-red'}`}>
            {data.y3Ebitda >= 0 ? '+' : ''}{data.y3Ebitda}%
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-ink-400">To EBITDA+</span>
          <span className="numeral tabular-nums text-ink-100">{data.monthsToEbitdaPlus}mo</span>
        </div>
        <div className="flex justify-between">
          <span className="text-ink-400">Model fit</span>
          <span className="text-ink-100">{'★'.repeat(data.modelFit)}{'·'.repeat(5 - data.modelFit)}</span>
        </div>
      </div>
      <p className="mt-3 pt-3 border-t border-ink-700/50 text-[10px] uppercase tracking-[0.1em] text-ink-400">{data.note}</p>
    </motion.div>
  )
}
