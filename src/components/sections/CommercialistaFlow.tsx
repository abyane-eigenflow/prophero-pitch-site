import { Section } from '@/components/ui/Section'
import { motion } from 'framer-motion'
import { ArrowRight, FileText, Calculator, Users, Euro } from 'lucide-react'

interface FlowStep {
  icon: typeof FileText
  title: string
  body: string
  number: string
  metric?: string
  metricLabel?: string
}

const STEPS: FlowStep[] = [
  {
    icon: Users,
    title: 'Client consults commercialista',
    body: 'Italian HNW client talks to their commercialista (tax advisor) about investing in a rental property. This conversation happens in 100% of serious Italian RE investment transactions.',
    number: '1',
    metric: '120k+',
    metricLabel: 'Commercialisti in ODCEC register',
  },
  {
    icon: Calculator,
    title: 'Commercialista identifies you as fit',
    body: "Client's profile matches your ICP (€150-500k ticket, yield-seeking, digital-literate). Commercialista has 20-partner relationship with you + understands the AI-driven product + renovation bonus calculator.",
    number: '2',
    metric: '20',
    metricLabel: 'Target partners Turin/Bologna/Milan',
  },
  {
    icon: FileText,
    title: 'Tax-feasibility deliverable',
    body: "Commercialista produces a specific tax-feasibility memo for this buyer: cedolare secca election, renovation bonus claim eligibility, plusvalenza projection. You are introduced as the recommended execution partner.",
    number: '3',
    metric: 'Fattura',
    metricLabel: 'ODCEC-compliant consultancy invoice',
  },
  {
    icon: Euro,
    title: 'You pay for the deliverable',
    body: "You pay €300-500 flat per tax-feasibility memo (NOT % of transaction — that would violate ODCEC Art 5/8-9). Client signs written disclosure. Commercialista retains duty to recommend alternatives if needed.",
    number: '4',
    metric: '€300-500',
    metricLabel: 'Flat fee per qualified lead',
  },
  {
    icon: Users,
    title: 'Lead pre-qualified enters funnel',
    body: 'The lead arrives to your Closer already tax-qualified — commercialista has done the analysis. Closer workload per engagement is ~30% lower. Implicit blended CAC ~€1,000 vs €3,500 paid-marketing CAC.',
    number: '5',
    metric: '35–40%',
    metricLabel: 'Y2 target share of leads',
  },
]

export function CommercialistaFlow() {
  return (
    <Section
      id="commercialista-flow"
      eyebrow="Section 6 · The moat"
      title={
        <>
          The <span className="italic text-azzurro-300">commercialista channel</span> Italy arbitrage
        </>
      }
      subtitle="Every Italian property transaction involving tax planning passes through a commercialista — the ODCEC professional gatekeeper. Spain has no equivalent single-profession gate. Structured correctly (fattura-di-consulenza, not referral commission), this channel delivers 30-35% of Y2 leads at 1/3 the paid-marketing CAC. This is the Italy thesis's highest-leverage insight."
      maxWidth="xl"
    >
      {/* Horizontal flow */}
      <div className="mb-12">
        <div className="grid gap-4 md:grid-cols-5">
          {STEPS.map((step, i) => (
            <motion.div
              key={i}
              className="relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
            >
              {i < STEPS.length - 1 && (
                <motion.div
                  className="absolute right-0 top-8 hidden translate-x-1/2 text-ink-600 md:block"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12 + 0.3 }}
                >
                  <ArrowRight size={20} />
                </motion.div>
              )}
              <div className="rounded-xl border border-ink-700 bg-ink-900/40 p-5 h-full">
                <div className="mb-3 flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-azzurro-500/10 text-xs font-semibold text-azzurro-300">
                    {step.number}
                  </span>
                  <step.icon size={16} className="text-azzurro-400" />
                </div>
                <h4 className="mb-2 font-display text-lg text-ink-100 leading-tight">
                  {step.title}
                </h4>
                <p className="text-sm text-ink-400 leading-relaxed">{step.body}</p>
                {step.metric && (
                  <div className="mt-3 pt-3 border-t border-ink-700/50">
                    <div className="font-display text-xl text-azzurro-300 numeral tabular-nums">
                      {step.metric}
                    </div>
                    <div className="text-[10px] uppercase tracking-[0.1em] text-ink-500">
                      {step.metricLabel}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* The legal reframe callout */}
      <motion.div
        className="rounded-xl border border-accent-amber/30 bg-accent-amber/5 p-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="mb-2 text-xs uppercase tracking-[0.2em] text-accent-amber">
          Legal framework correction vs V1
        </div>
        <p className="text-ink-200 leading-relaxed">
          The initial framing of this insight as a "referral-commission partnership" was{' '}
          <strong className="text-accent-amber">non-compliant with ODCEC Codice Deontologico</strong>
          {' '}(Art 5 Independence, Art 8-9 Conflict of Interest, Art 18 Incompatibility). Pure procacciamento fees would trigger disciplinary risk. The <strong className="text-ink-50">fattura-di-consulenza</strong> structure above — specific deliverable + flat fee + client disclosure — is compliant. Pre-launch: validate with ODCEC Torino + Italian professional-regulation counsel (~€25-50k, 8-12 weeks).
        </p>
      </motion.div>

      {/* Comparison Spain vs Italy channel mix */}
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-ink-700 bg-ink-900/40 p-6">
          <div className="mb-4 text-xs uppercase tracking-[0.2em] text-ink-400">Your Spain 2025 baseline mix</div>
          <ChannelRow label="Paid Marketing" value="43%" emphasize={false} />
          <ChannelRow label="Ambassador" value="16%" emphasize={false} />
          <ChannelRow label="C2C Referral" value="14%" emphasize={false} />
          <ChannelRow label="Organic / SEO" value="11%" emphasize={false} />
          <ChannelRow label="Family & Friends" value="7%" emphasize={false} />
          <ChannelRow label="Repeat Buy" value="4%" emphasize={false} />
          <ChannelRow label="App" value="3%" emphasize={false} />
          <ChannelRow label="Partnerships (commercialista adjacent)" value="2%" emphasize isWeak />
        </div>
        <div className="rounded-xl border border-azzurro-500/30 bg-azzurro-500/5 p-6">
          <div className="mb-4 text-xs uppercase tracking-[0.2em] text-azzurro-400">
            Italy Y2 target mix
          </div>
          <ChannelRow label="Paid Marketing" value="30%" emphasize={false} />
          <ChannelRow label="Commercialista advisory" value="35%" emphasize isStrong />
          <ChannelRow label="C2C Referral" value="12%" emphasize={false} />
          <ChannelRow label="Organic / SEO" value="10%" emphasize={false} />
          <ChannelRow label="Ambassador" value="8%" emphasize={false} />
          <ChannelRow label="Family & Friends" value="5%" emphasize={false} />
        </div>
      </div>
    </Section>
  )
}

function ChannelRow({
  label,
  value,
  emphasize,
  isWeak,
  isStrong,
}: {
  label: string
  value: string
  emphasize: boolean
  isWeak?: boolean
  isStrong?: boolean
}) {
  return (
    <div className="flex items-center justify-between border-b border-ink-700/50 py-2 last:border-0 text-sm">
      <span className={emphasize ? (isStrong ? 'text-azzurro-200 font-medium' : isWeak ? 'text-ink-500' : 'text-ink-200') : 'text-ink-300'}>
        {label}
      </span>
      <span className={`numeral tabular-nums ${emphasize && isStrong ? 'text-azzurro-300 font-semibold' : emphasize && isWeak ? 'text-ink-500' : 'text-ink-100'}`}>
        {value}
      </span>
    </div>
  )
}
