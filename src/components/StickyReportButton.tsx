import { motion } from 'framer-motion'
import { FileText } from 'lucide-react'

interface Props {
  onClick: () => void
}

export function StickyReportButton({ onClick }: Props) {
  return (
    <motion.button
      onClick={onClick}
      className="fixed right-4 top-4 z-50 group flex items-center gap-2 rounded-full border border-azzurro-500/40 bg-ink-900/90 px-4 py-2.5 text-sm text-azzurro-200 shadow-lg shadow-azzurro-900/30 backdrop-blur transition-all hover:border-azzurro-400 hover:bg-azzurro-500/10 hover:text-azzurro-100 md:right-6 md:top-6 md:px-5 md:py-3"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.5 }}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
    >
      <FileText size={16} className="text-azzurro-400 transition-transform group-hover:rotate-3" />
      <span className="hidden sm:inline font-medium">Full report</span>
      <span className="sm:hidden font-medium">PDF</span>
    </motion.button>
  )
}
