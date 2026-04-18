import { useState } from 'react'
import { Section } from '@/components/ui/Section'
import { GTM_PHASES, HIRING_PLAN, LEGAL_SETUP, CHANNEL_MIX_FORECAST } from '@/data/gtm'
import { cn } from '@/lib/utils'
import { motion, AnimatePresence } from 'framer-motion'
import { Users, FileText, TrendingUp, Calendar } from 'lucide-react'

type TabKey = 'phases' | 'hiring' | 'legal' | 'channels'

const TABS: { key: TabKey; label: string; icon: typeof Users }[] = [
  { key: 'phases', label: 'Phase 1 / 2 / 3', icon: Calendar },
  { key: 'hiring', label: 'Hiring plan', icon: Users },
  { key: 'legal', label: 'Legal entity', icon: FileText },
  { key: 'channels', label: 'Channel mix Y1→Y3', icon: TrendingUp },
]

export function GoToMarketPlan() {
  const [tab, setTab] = useState<TabKey>('phases')

  return (
    <Section
      id="gtm-plan"
      eyebrow="Section 8 · Execution plan"
      title={
        <>
          From Q4-2026 <span className="italic text-azzurro-300">to Y3 scale</span>
        </>
      }
      subtitle="The go-to-market is not a vibe — it's a sequenced execution plan. Three phases, five hires, six legal steps, nine channels. Every assumption is tied back to the P&L model. Every hire has a named fallback."
      maxWidth="xl"
    >
      {/* Tabs */}
      <div className="mb-8 flex flex-wrap gap-2">
        {TABS.map((t) => {
          const Icon = t.icon
          const active = tab === t.key
          return (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={cn(
                'flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm transition-all',
                active
                  ? 'border-azzurro-500 bg-azzurro-500/10 text-azzurro-200'
                  : 'border-ink-700 text-ink-300 hover:border-ink-500 hover:text-ink-100',
              )}
            >
              <Icon size={14} />
              {t.label}
            </button>
          )
        })}
      </div>

      <AnimatePresence mode="wait">
        {tab === 'phases' && (
          <motion.div
            key="phases"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="grid gap-5 md:grid-cols-3"
          >
            {GTM_PHASES.map((p, i) => (
              <div key={p.phase} className="relative rounded-xl border border-ink-700 bg-ink-900/40 p-6">
                <div className="mb-3 flex items-baseline justify-between">
                  <span className="text-xs uppercase tracking-[0.2em] text-azzurro-400">{p.phase}</span>
                  <span className="font-display text-xl numeral tabular-nums text-ink-100">{p.budget}</span>
                </div>
                <h4 className="mb-1 font-display text-2xl text-ink-50 leading-tight">{p.label}</h4>
                <div className="mb-4 text-sm text-ink-400">{p.period}</div>

                <div className="mb-4 flex flex-wrap gap-1.5">
                  {p.cities.map((c) => (
                    <span key={c} className="rounded bg-azzurro-500/10 px-2 py-0.5 text-[10px] uppercase tracking-[0.1em] text-azzurro-300">
                      {c}
                    </span>
                  ))}
                </div>

                <p className="mb-4 text-sm text-ink-200 leading-relaxed border-l-2 border-azzurro-500/40 pl-3">
                  {p.summary}
                </p>

                <div>
                  <div className="mb-2 text-[10px] uppercase tracking-[0.15em] text-azzurro-400 font-semibold">
                    Key moves
                  </div>
                  <ul className="space-y-1.5 text-xs text-ink-300">
                    {p.keyMoves.map((m, idx) => (
                      <li key={idx} className="flex gap-1.5">
                        <span className="mt-0.5 shrink-0 text-azzurro-500">{i + 1}.{idx + 1}</span>
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {tab === 'hiring' && (
          <motion.div
            key="hiring"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="rounded-xl border border-ink-700 bg-ink-900/40 overflow-hidden"
          >
            <div className="bg-ink-900/70 border-b border-ink-700 px-6 py-3 text-xs uppercase tracking-[0.2em] text-azzurro-400">
              Y1 hiring plan · 5 FTE by Month 6 · ~€420k/year total
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-xs uppercase tracking-[0.1em] text-ink-400">
                    <th className="p-3 text-left font-medium">Role</th>
                    <th className="p-3 text-left font-medium">Timing</th>
                    <th className="p-3 text-right font-medium">Monthly cost</th>
                    <th className="p-3 text-left font-medium">Primary channel</th>
                    <th className="p-3 text-left font-medium">Fallback</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink-800">
                  {HIRING_PLAN.map((h) => (
                    <tr key={h.role} className="hover:bg-ink-800/30">
                      <td className="p-3 font-medium text-ink-100">{h.role}</td>
                      <td className="p-3 text-ink-300 whitespace-nowrap">{h.timing}</td>
                      <td className="p-3 text-right numeral tabular-nums text-ink-200">{h.monthlyCost}</td>
                      <td className="p-3 text-xs text-ink-400">{h.channel}</td>
                      <td className="p-3 text-xs text-ink-500 italic">{h.fallback}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {tab === 'legal' && (
          <motion.div
            key="legal"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <div className="mb-4 rounded-xl border border-ink-700 bg-ink-900/40 p-6">
              <div className="mb-2 text-xs uppercase tracking-[0.2em] text-azzurro-400">
                Legal entity setup (pre-launch · Month -3 to Month 0)
              </div>
              <p className="text-sm text-ink-300">
                ~<strong className="text-ink-100">€25-35k total pre-launch CAPEX</strong> (embedded in Y1 model). ~<strong className="text-ink-100">3 months</strong> end-to-end. Italian srl with €10k social capital (recoverable WC).
              </p>
            </div>
            <div className="space-y-3">
              {LEGAL_SETUP.map((l, i) => (
                <motion.div
                  key={l.step}
                  className="flex items-start gap-4 rounded-lg border border-ink-700 bg-ink-900/40 p-4"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-azzurro-500/10 text-azzurro-300 font-display text-lg">
                    {i + 1}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-baseline justify-between gap-4 mb-1">
                      <h5 className="font-medium text-ink-100">{l.step}</h5>
                      <span className="shrink-0 font-display text-sm numeral tabular-nums text-azzurro-300">
                        {l.cost}
                      </span>
                    </div>
                    <div className="text-xs text-ink-500 mb-1">{l.timeline}</div>
                    <p className="text-sm text-ink-400 leading-relaxed">{l.note}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {tab === 'channels' && (
          <motion.div
            key="channels"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="rounded-xl border border-ink-700 bg-ink-900/40 overflow-hidden"
          >
            <div className="bg-ink-900/70 border-b border-ink-700 px-6 py-3 text-xs uppercase tracking-[0.2em] text-azzurro-400">
              Channel mix evolution · Y1 → Y2 → Y3
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-xs uppercase tracking-[0.1em] text-ink-400">
                    <th className="p-3 text-left font-medium">Channel</th>
                    <th className="p-3 text-right font-medium">Y1 (2027)</th>
                    <th className="p-3 text-right font-medium">Y2 (2028)</th>
                    <th className="p-3 text-right font-medium">Y3 (2029)</th>
                    <th className="p-3 text-center font-medium">Trend</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink-800">
                  {CHANNEL_MIX_FORECAST.map((c) => {
                    const trend = c.y3 > c.y1 ? '↑↑' : c.y3 < c.y1 ? '↓' : '→'
                    const trendColor = c.y3 > c.y1 ? 'text-accent-green' : c.y3 < c.y1 ? 'text-ink-500' : 'text-ink-400'
                    const isCommercialista = c.channel.toLowerCase().includes('commercialista')
                    return (
                      <tr
                        key={c.channel}
                        className={cn(
                          'hover:bg-ink-800/30',
                          isCommercialista && 'bg-azzurro-900/20',
                        )}
                      >
                        <td className={cn('p-3', isCommercialista ? 'text-azzurro-200 font-medium' : 'text-ink-200')}>
                          {c.channel}
                          {isCommercialista && (
                            <span className="ml-2 text-[9px] uppercase tracking-[0.1em] text-azzurro-400">
                              moat
                            </span>
                          )}
                        </td>
                        <td className="p-3 text-right numeral tabular-nums text-ink-300">{c.y1}%</td>
                        <td className="p-3 text-right numeral tabular-nums text-ink-300">{c.y2}%</td>
                        <td className={cn('p-3 text-right numeral tabular-nums', isCommercialista ? 'text-azzurro-300 font-semibold' : 'text-ink-200')}>
                          {c.y3}%
                        </td>
                        <td className={cn('p-3 text-center', trendColor)}>{trend}</td>
                      </tr>
                    )
                  })}
                  <tr className="border-t-2 border-ink-700 bg-ink-900/50">
                    <td className="p-3 text-xs uppercase tracking-[0.1em] text-ink-400">Blended CAC (USD)</td>
                    <td className="p-3 text-right numeral tabular-nums text-ink-100 font-semibold">$4,500</td>
                    <td className="p-3 text-right numeral tabular-nums text-ink-100 font-semibold">$3,780</td>
                    <td className="p-3 text-right numeral tabular-nums text-accent-green font-semibold">$1,930</td>
                    <td className="p-3 text-center text-accent-green">↓↓</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  )
}
