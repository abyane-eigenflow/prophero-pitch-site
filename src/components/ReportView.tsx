import { motion } from 'framer-motion'
import { ArrowLeft, Download, FileText, ExternalLink } from 'lucide-react'
import { DELIVERABLE_META } from '@/data/sources'

const PDF_URL = '/prophero-full-report.pdf'

interface Props {
  onClose: () => void
}

export function ReportView({ onClose }: Props) {
  return (
    <motion.div
      className="fixed inset-0 z-[60] flex flex-col bg-ink-950"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <header className="flex items-center justify-between gap-4 border-b border-ink-700 bg-ink-900/80 px-4 py-3 backdrop-blur md:px-8 md:py-4">
        <div className="flex items-center gap-3 md:gap-4 min-w-0">
          <button
            onClick={onClose}
            className="flex items-center gap-2 rounded-lg border border-ink-700 px-3 py-2 text-sm text-ink-300 transition-colors hover:border-ink-500 hover:text-ink-100"
            aria-label="Back to pitch"
          >
            <ArrowLeft size={14} />
            <span className="hidden sm:inline">Back to pitch</span>
          </button>
          <div className="hidden md:block h-8 w-px bg-ink-700" />
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-azzurro-400">
              <FileText size={12} />
              Full report
            </div>
            <h1 className="truncate font-display text-lg text-ink-100 md:text-xl">
              {DELIVERABLE_META.title}
            </h1>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <a
            href={PDF_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg border border-ink-700 px-3 py-2 text-sm text-ink-300 transition-colors hover:border-ink-500 hover:text-ink-100"
            aria-label="Open PDF in new tab"
          >
            <ExternalLink size={14} />
            <span className="hidden md:inline">New tab</span>
          </a>
          <a
            href={PDF_URL}
            download="PropHero_Strategic_Analysis.pdf"
            className="flex items-center gap-2 rounded-lg border border-azzurro-500 bg-azzurro-500/10 px-4 py-2 text-sm font-medium text-azzurro-200 transition-all hover:bg-azzurro-500/20"
          >
            <Download size={14} />
            <span>Download PDF</span>
          </a>
        </div>
      </header>

      {/* Meta strip */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-1 border-b border-ink-800 bg-ink-900/40 px-4 py-2 text-xs text-ink-400 md:px-8">
        <span>{DELIVERABLE_META.subtitle}</span>
        <span className="hidden md:inline">·</span>
        <span>Delivery: {DELIVERABLE_META.deliveryDate}</span>
        <span className="hidden md:inline">·</span>
        <span>{DELIVERABLE_META.fxBase}</span>
        <span className="hidden md:inline">·</span>
        <span>≈14,500 words · 12 sections</span>
      </div>

      {/* PDF viewer */}
      <div className="flex-1 overflow-hidden bg-ink-900">
        <iframe
          src={`${PDF_URL}#toolbar=1&navpanes=1&view=FitH`}
          title="PropHero Strategic Analysis — Full Report"
          className="h-full w-full border-0"
        />
      </div>

      {/* Fallback for browsers that can't render PDF inline */}
      <noscript>
        <div className="p-8 text-center text-ink-300">
          Your browser doesn't support inline PDF viewing.{' '}
          <a href={PDF_URL} className="text-azzurro-300 underline">
            Download the PDF directly
          </a>
          .
        </div>
      </noscript>
    </motion.div>
  )
}
