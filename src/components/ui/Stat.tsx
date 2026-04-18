import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface StatProps {
  label: string
  value: string
  sublabel?: string
  accent?: 'azzurro' | 'green' | 'red' | 'amber' | 'default'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
}

const accentColors = {
  azzurro: 'text-azzurro-400',
  green: 'text-accent-green',
  red: 'text-accent-red',
  amber: 'text-accent-amber',
  default: 'text-ink-50',
}

const sizeClasses = {
  sm: 'text-2xl md:text-3xl',
  md: 'text-3xl md:text-4xl',
  lg: 'text-4xl md:text-5xl',
  xl: 'text-5xl md:text-6xl',
}

export function Stat({ label, value, sublabel, accent = 'default', size = 'md', className }: StatProps) {
  return (
    <div className={cn('flex flex-col gap-1', className)}>
      <div className="text-xs md:text-sm uppercase tracking-[0.15em] text-ink-400 font-medium">
        {label}
      </div>
      <motion.div
        className={cn(
          'font-display font-medium numeral tabular-nums leading-[1.05]',
          sizeClasses[size],
          accentColors[accent],
        )}
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        {value}
      </motion.div>
      {sublabel && (
        <div className="text-sm text-ink-400 leading-snug">{sublabel}</div>
      )}
    </div>
  )
}
