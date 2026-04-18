import { Section } from '@/components/ui/Section'
import { motion } from 'framer-motion'
import { CheckCircle2, AlertCircle, Wallet, Users, Code, Heart } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Dimension {
  key: string
  label: string
  icon: typeof Wallet
  status: 'green' | 'amber' | 'red'
  verdict: string
  evidence: string[]
  risk?: string
}

const DIMENSIONS: Dimension[] = [
  {
    key: 'financial',
    label: 'Financial capacity',
    icon: Wallet,
    status: 'green',
    verdict: "€1.82M cumulative need = ~15% of available cash. Comfortable.",
    evidence: [
      '2025 revenue €35M+ at ~10% EBITDA → ~€3.5M annual cash generation',
      'Series A Feb-2025 €16M + BBVA Spark Aug-2025 €2.5M = €18.5M fresh 2025',
      'Estimated early-2027 cash balance ~€12M (post 2025-26 OpEx growth)',
      'Italy cumulative 3-year need = $2.13M = €1.82M → 15% of cash',
    ],
  },
  {
    key: 'c-suite',
    label: 'C-suite bandwidth',
    icon: Users,
    status: 'amber',
    verdict: 'Tight. Requires VP International hire as gating condition.',
    evidence: [
      'Founders already split between Spain depth + global strategy',
      'Country Manager hire absorbs 80% day-to-day Italy load',
      'Founder time expected: 20% first 6 months, <10% thereafter',
      'Precedent: Ireland 2024 opened with similar bandwidth allocation',
    ],
    risk: 'Gate: VP International / Head of Global Expansion must be hired by July 2026 BEFORE Italy launch approval. If not filled, Italy launch pushes to Q1-2027.',
  },
  {
    key: 'tech',
    label: 'Tech / product bandwidth',
    icon: Code,
    status: 'green',
    verdict: "20% dev capacity for 4-6 months = doable with 1-2 FTE eng.",
    evidence: [
      'Italian AI Wealth Advisor IT-language fine-tune: 2-3 mo × 1 ML engineer',
      'Notary API integration: 3-4 mo × 1 backend engineer',
      'Italian UI/copy localization: 2 mo × 1 frontend engineer',
      'Madrid + Valencia + Barcelona tech teams have capacity (Spain roadmap in stabilisation per Feb-2026 comms)',
    ],
  },
  {
    key: 'hr',
    label: 'HR bandwidth',
    icon: Heart,
    status: 'green',
    verdict: 'Open post-Australia cuts. Can absorb 5 Italian hires in parallel.',
    evidence: [
      'Headcount 150 (Feb-2026) down from 186 (late 2025) post-AU cuts — lean but stable',
      'Current hiring pipeline focused on Spain supply-side (Madrid/Valencia)',
      'No Italian-language roles posted → ramp from zero but Spain-Italy bilingual profiles common in Madrid',
      'Italian srl employment law mirrors Spanish S.L. — HR playbook transfers',
    ],
  },
]

const STATUS_CONFIG = {
  green: {
    icon: CheckCircle2,
    color: 'text-accent-green',
    bgBorder: 'border-accent-green/30 bg-accent-green/5',
    label: 'GO',
  },
  amber: {
    icon: AlertCircle,
    color: 'text-accent-amber',
    bgBorder: 'border-accent-amber/30 bg-accent-amber/5',
    label: 'GATE',
  },
  red: {
    icon: AlertCircle,
    color: 'text-accent-red',
    bgBorder: 'border-accent-red/30 bg-accent-red/5',
    label: 'BLOCKER',
  },
}

export function OrganizationalReadiness() {
  return (
    <Section
      id="org-readiness"
      eyebrow="Section 9 · Can you actually do this?"
      title={
        <>
          4 capacity dimensions. <span className="italic text-azzurro-300">3 green, 1 gated.</span>
        </>
      }
      subtitle="A market entry plan that your organization can't execute is theoretical. Below: the honest assessment of your current capacity across financial, leadership, tech, and HR dimensions — as inferred from public filings (2025 revenue, Australia cuts, Series A, hiring board). Italy is doable. UK or UAE would require materially more leadership bandwidth."
      maxWidth="xl"
      dark
    >
      <div className="grid gap-5 md:grid-cols-2">
        {DIMENSIONS.map((d, i) => {
          const Icon = d.icon
          const StatusIcon = STATUS_CONFIG[d.status].icon
          return (
            <motion.div
              key={d.key}
              className={cn(
                'rounded-xl border p-6',
                STATUS_CONFIG[d.status].bgBorder,
              )}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={cn('flex h-10 w-10 items-center justify-center rounded-lg bg-ink-900/80', STATUS_CONFIG[d.status].color)}>
                    <Icon size={18} />
                  </div>
                  <h3 className="font-display text-xl text-ink-50">{d.label}</h3>
                </div>
                <div className={cn('flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.15em] font-semibold bg-ink-900/80', STATUS_CONFIG[d.status].color)}>
                  <StatusIcon size={12} />
                  {STATUS_CONFIG[d.status].label}
                </div>
              </div>

              <p className="mb-4 text-sm text-ink-200 leading-relaxed font-medium border-l-2 border-ink-600 pl-3">
                {d.verdict}
              </p>

              <div className="mb-3">
                <div className="mb-2 text-[10px] uppercase tracking-[0.15em] text-ink-400 font-semibold">
                  Evidence
                </div>
                <ul className="space-y-1.5 text-xs text-ink-300">
                  {d.evidence.map((e, idx) => (
                    <li key={idx} className="flex gap-1.5">
                      <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-azzurro-500" />
                      <span>{e}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {d.risk && (
                <div className="rounded border border-accent-amber/30 bg-accent-amber/5 px-3 py-2 text-xs text-ink-200 flex items-start gap-2">
                  <AlertCircle size={12} className="mt-0.5 shrink-0 text-accent-amber" />
                  <span>
                    <strong className="text-accent-amber">Gating condition:</strong> {d.risk}
                  </span>
                </div>
              )}
            </motion.div>
          )
        })}
      </div>

      <motion.div
        className="mt-8 rounded-xl border border-azzurro-500/30 bg-azzurro-500/5 p-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="mb-2 text-xs uppercase tracking-[0.2em] text-azzurro-400 font-semibold">
          Verdict
        </div>
        <p className="text-ink-200 leading-relaxed">
          <strong className="text-azzurro-200">Italy 5th country is feasible</strong> given current capacity. UK would require more leadership bandwidth (PropTech competitive warfare + Section 24 tax complexity); UAE requires net-new regulatory jurisdiction + HNW client servicing model. Italy is the option your org can absorb <em>without</em> bringing in a new VP International in Y1 — but VP International in Q1-2026 is the single gating hire that unblocks Country 6 (UAE) for 2028.
        </p>
      </motion.div>
    </Section>
  )
}
