import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface SectionProps {
  id: string
  label?: string
  eyebrow?: string
  title?: string | ReactNode
  subtitle?: string | ReactNode
  children: ReactNode
  className?: string
  maxWidth?: 'md' | 'lg' | 'xl' | 'full'
  dark?: boolean
}

const maxWidthClasses = {
  md: 'max-w-4xl',
  lg: 'max-w-6xl',
  xl: 'max-w-7xl',
  full: 'max-w-full',
}

export function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  className,
  maxWidth = 'xl',
  dark = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'relative w-full px-6 py-24 md:py-32',
        dark && 'bg-ink-900/50',
        className,
      )}
    >
      <div className={cn('mx-auto', maxWidthClasses[maxWidth])}>
        {(eyebrow || title || subtitle) && (
          <motion.div
            className="mb-12 md:mb-16"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            {eyebrow && (
              <div className="mb-4 flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-azzurro-400">
                <span className="inline-block h-px w-8 bg-azzurro-400" />
                {eyebrow}
              </div>
            )}
            {title && (
              <h2 className="mb-6 max-w-3xl text-balance">{title}</h2>
            )}
            {subtitle && (
              <p className="max-w-2xl text-lg text-ink-300 md:text-xl leading-relaxed">
                {subtitle}
              </p>
            )}
          </motion.div>
        )}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  )
}
