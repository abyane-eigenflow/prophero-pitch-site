import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'

export function Hero() {
  const scrollToNext = () => {
    const el = document.getElementById('spain-problem')
    el?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-20"
    >
      {/* Background gradient accent */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-azzurro-900/10 to-transparent" />
      <div className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-azzurro-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl text-center">
        <motion.div
          className="mb-6 flex items-center justify-center gap-3 text-xs uppercase tracking-[0.25em] text-azzurro-300"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <span className="inline-block h-px w-12 bg-azzurro-400" />
          5th Market Entry · Q4-2026
          <span className="inline-block h-px w-12 bg-azzurro-400" />
        </motion.div>

        <motion.h1
          className="mb-6 text-balance font-display text-[clamp(4rem,12vw,9rem)] leading-[0.95] tracking-tighter text-ink-50"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
        >
          Italy.
          <br />
          <span className="italic text-azzurro-300">Via Turin.</span>
        </motion.h1>

        <motion.p
          className="mx-auto mb-12 max-w-2xl text-lg text-ink-300 md:text-xl leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          Not the biggest, flashiest, or cheapest option. The only one where your existing playbook compounds rather than needing to be rebuilt — and the only one where the cumulative cash requirement is fundable without dilution.
        </motion.p>

        <motion.div
          className="mb-16 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <StatInline label="3Y revenue" value="$13.9M" />
          <Divider />
          <StatInline label="Y3 EBITDA margin" value="+0.7%" accent />
          <Divider />
          <StatInline label="LTV/CAC Y3" value="13.9×" />
          <Divider />
          <StatInline label="Cumulative cash need" value="$2.13M" />
        </motion.div>

        <motion.button
          onClick={scrollToNext}
          className="group flex flex-col items-center gap-3 rounded-full px-6 py-3 text-sm text-ink-300 transition-colors hover:text-azzurro-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          whileHover={{ y: 4 }}
        >
          <span className="uppercase tracking-[0.2em]">Scroll to explore the case</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown size={18} />
          </motion.div>
        </motion.button>
      </div>

      {/* Bottom indicator of full 11 sections */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-ink-600">
        <span className="h-px w-8 bg-ink-700" />
        <span>11 sections</span>
        <span className="h-px w-8 bg-ink-700" />
      </div>
    </section>
  )
}

function StatInline({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <span className="text-xs uppercase tracking-[0.15em] text-ink-500">{label}</span>
      <span className={`font-display text-2xl font-medium numeral tabular-nums ${accent ? 'text-accent-green' : 'text-ink-100'}`}>
        {value}
      </span>
    </div>
  )
}

function Divider() {
  return <span className="hidden h-8 w-px bg-ink-700 md:inline-block" />
}
