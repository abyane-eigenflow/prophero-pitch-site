import { Section } from '@/components/ui/Section'
import { motion } from 'framer-motion'
import { KPI_GATES, HARD_KILL_CRITERIA } from '@/data/kpis'
import { Check, X, Target, AlertTriangle } from 'lucide-react'

export function KPITimeline() {
  return (
    <Section
      id="kpi-timeline"
      eyebrow="Section 10 · Execution discipline"
      title={
        <>
          4 gates. <span className="italic text-azzurro-300">Kill triggers, not excuses.</span>
        </>
      }
      subtitle="Structured performance reviews at Month 3, 6, 12, and 24. Each gate has must-haves (hard requirements), kill triggers (conditions that end Italy and pivot to UAE/Country 6), and stretch targets. Six hard-kill criteria override gate logic if triggered any time. This is how a mature operator team runs market entry — not 'hope we did well, evaluate in Y2.'"
      maxWidth="xl"
    >
      {/* Timeline */}
      <div className="relative mb-12">
        {/* Horizontal line */}
        <div className="absolute left-0 right-0 top-6 h-px bg-gradient-to-r from-transparent via-azzurro-500/50 to-transparent hidden md:block" />

        <div className="grid gap-6 md:grid-cols-4">
          {KPI_GATES.map((gate, i) => (
            <motion.div
              key={gate.id}
              className="relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              {/* Dot */}
              <div className="absolute left-6 top-3 hidden h-6 w-6 -translate-x-1/2 rounded-full border-2 border-ink-950 bg-azzurro-500 md:block" />

              <div className="rounded-xl border border-ink-700 bg-ink-900/40 p-5 md:mt-16">
                <div className="mb-1 text-xs uppercase tracking-[0.15em] text-azzurro-400">
                  Month {gate.month} · {gate.quarter}
                </div>
                <h4 className="mb-4 font-display text-lg text-ink-100 leading-tight">
                  {gate.label}
                </h4>

                <div className="mb-4">
                  <div className="mb-2 flex items-center gap-2 text-[10px] uppercase tracking-[0.1em] text-accent-green font-semibold">
                    <Check size={12} />
                    Must-haves
                  </div>
                  <ul className="space-y-1.5 text-xs text-ink-300">
                    {gate.mustHaves.map((m, idx) => (
                      <li key={idx} className="flex gap-1.5">
                        <span className="mt-0.5 shrink-0 text-accent-green">→</span>
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {gate.killTriggers.length > 0 && (
                  <div className="mb-4">
                    <div className="mb-2 flex items-center gap-2 text-[10px] uppercase tracking-[0.1em] text-accent-red font-semibold">
                      <X size={12} />
                      Kill trigger
                    </div>
                    <ul className="space-y-1.5 text-xs text-ink-300">
                      {gate.killTriggers.map((k, idx) => (
                        <li key={idx} className="flex gap-1.5 rounded border border-accent-red/20 bg-accent-red/5 p-2">
                          <span className="mt-0.5 shrink-0 text-accent-red">!</span>
                          <span>{k}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {gate.stretchTargets && gate.stretchTargets.length > 0 && (
                  <div>
                    <div className="mb-2 flex items-center gap-2 text-[10px] uppercase tracking-[0.1em] text-azzurro-400 font-semibold">
                      <Target size={12} />
                      Stretch
                    </div>
                    <ul className="space-y-1 text-xs text-ink-500">
                      {gate.stretchTargets.map((s, idx) => (
                        <li key={idx} className="flex gap-1.5">
                          <span className="mt-0.5 shrink-0">·</span>
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Hard kill criteria */}
      <motion.div
        className="rounded-xl border border-accent-red/30 bg-accent-red/5 p-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="mb-4 flex items-center gap-2">
          <AlertTriangle size={16} className="text-accent-red" />
          <span className="text-xs uppercase tracking-[0.2em] text-accent-red font-semibold">
            Hard kill criteria (override gates, trigger anytime)
          </span>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {HARD_KILL_CRITERIA.map((c, i) => (
            <div key={i} className="flex items-start gap-2 text-sm text-ink-300">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-red" />
              <span>{c}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 border-t border-accent-red/20 pt-4 text-xs text-ink-400">
          If any hard kill trigger fires: pause hiring, freeze marketing spend, run 4-week re-plan. Exit if no viable pivot identified within 90 days.
        </p>
      </motion.div>
    </Section>
  )
}
