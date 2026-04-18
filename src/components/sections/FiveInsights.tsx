import { Section } from '@/components/ui/Section'
import { INSIGHTS } from '@/data/insights'
import { motion } from 'framer-motion'
import { MapPin, Users, Clock, UserCheck, Coins, AlertTriangle } from 'lucide-react'

const INSIGHT_ICONS = [MapPin, Users, Clock, UserCheck, Coins]

export function FiveInsights() {
  return (
    <Section
      id="five-insights"
      eyebrow="The differentiators"
      title={
        <>
          5 insights that make <span className="italic text-azzurro-300">this pitch different</span>
        </>
      }
      subtitle="Most strategy cases stop at market sizing and P&L. These 5 angles are what turn a defensible case into a memorable one. Each is evidenced; 2 carry flagged risks we've already scoped mitigation for."
      maxWidth="xl"
      dark
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {INSIGHTS.map((insight, i) => {
          const Icon = INSIGHT_ICONS[i] || MapPin
          const span = i === 4 ? 'md:col-span-2 lg:col-span-1' : ''
          return (
            <motion.div
              key={insight.number}
              className={`group relative flex flex-col rounded-xl border border-ink-700 bg-ink-900/40 p-6 transition-all hover:border-azzurro-500/50 hover:bg-azzurro-900/10 ${span}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-azzurro-500/10 text-azzurro-300">
                  <Icon size={18} />
                </div>
                <span className="font-display text-4xl font-light text-ink-600 group-hover:text-azzurro-500/40 transition-colors">
                  #{insight.number}
                </span>
              </div>

              <h3 className="mb-2 font-display text-xl text-ink-50 leading-tight">
                {insight.title}
              </h3>
              <p className="mb-4 text-sm italic text-azzurro-200/80 leading-relaxed">
                {insight.hook}
              </p>
              <p className="mb-4 text-sm text-ink-300 leading-relaxed flex-1">
                {insight.body}
              </p>

              <div className="mt-auto space-y-2 border-t border-ink-700/60 pt-4">
                <div className="text-[10px] uppercase tracking-[0.15em] text-azzurro-400 font-semibold">
                  Evidence
                </div>
                <ul className="space-y-1.5 text-xs text-ink-400">
                  {insight.evidence.map((e, idx) => (
                    <li key={idx} className="flex gap-1.5">
                      <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-azzurro-500" />
                      <span>{e}</span>
                    </li>
                  ))}
                </ul>

                {insight.risk && (
                  <div className="mt-3 flex items-start gap-2 rounded border border-accent-amber/30 bg-accent-amber/5 px-3 py-2 text-xs text-ink-300">
                    <AlertTriangle size={12} className="mt-0.5 shrink-0 text-accent-amber" />
                    <span>{insight.risk}</span>
                  </div>
                )}
              </div>
            </motion.div>
          )
        })}
      </div>

      <motion.div
        className="mt-10 rounded-xl border border-azzurro-500/30 bg-azzurro-500/5 p-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <p className="text-center text-ink-200 leading-relaxed">
          <strong className="text-azzurro-200">Why they cluster on Italy:</strong> Turin geography, commercialista channel, renovation bonus timing, Casavo talent availability, and EU capital-stack optionality are <em>simultaneously</em> true only for Italy. Mexico has 1 (diaspora). UK has 0. UAE has 0. These are compounding advantages, not scattered benefits.
        </p>
      </motion.div>
    </Section>
  )
}
