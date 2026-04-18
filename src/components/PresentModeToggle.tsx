import { motion } from 'framer-motion'
import { Presentation } from 'lucide-react'

interface Props {
  onClick: () => void
}

export function PresentModeToggle({ onClick }: Props) {
  return (
    <motion.button
      onClick={onClick}
      className="fixed left-4 top-4 z-50 group flex items-center gap-2 rounded-full border border-ink-700 bg-ink-900/90 px-4 py-2.5 text-sm text-ink-200 shadow-lg backdrop-blur transition-all hover:border-azzurro-400 hover:bg-azzurro-500/10 hover:text-azzurro-100 md:left-6 md:top-6 md:px-5 md:py-3"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.5 }}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      aria-label="Enter presentation mode"
    >
      <Presentation size={16} className="text-azzurro-400 transition-transform group-hover:scale-110" />
      <span className="hidden sm:inline font-medium">Present</span>
    </motion.button>
  )
}
