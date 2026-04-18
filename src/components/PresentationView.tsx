import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, X, Maximize2 } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface SlideDescriptor {
  id: string
  label: string
  node: ReactNode
}

interface Props {
  slides: SlideDescriptor[]
  currentIndex: number
  onPrev: () => void
  onNext: () => void
  onExit: () => void
  onGoto: (i: number) => void
}

export function PresentationView({ slides, currentIndex, onPrev, onNext, onExit, onGoto }: Props) {
  const [showToc, setShowToc] = useState(false)
  const contentRef = useRef<HTMLDivElement>(null)

  // Reset scroll to top when slide changes
  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTop = 0
    }
  }, [currentIndex])

  // Auto-hide cursor / minimal chrome after inactivity
  const [chromeVisible, setChromeVisible] = useState(true)
  useEffect(() => {
    let timer: number
    const onMove = () => {
      setChromeVisible(true)
      clearTimeout(timer)
      timer = window.setTimeout(() => setChromeVisible(false), 3000)
    }
    window.addEventListener('mousemove', onMove)
    onMove()
    return () => {
      window.removeEventListener('mousemove', onMove)
      clearTimeout(timer)
    }
  }, [])

  const slide = slides[currentIndex]
  const isFirst = currentIndex === 0
  const isLast = currentIndex === slides.length - 1

  return (
    <div className="fixed inset-0 z-[55] flex flex-col bg-ink-950">
      {/* Top bar — slide counter + title + exit */}
      <motion.header
        className="relative flex items-center justify-between gap-4 border-b border-ink-800/80 bg-ink-900/80 px-4 py-2.5 backdrop-blur md:px-6 md:py-3"
        animate={{ opacity: chromeVisible ? 1 : 0.15 }}
        transition={{ duration: 0.3 }}
      >
        <button
          onClick={() => setShowToc((v) => !v)}
          className="flex items-center gap-3 text-sm text-ink-300 transition-colors hover:text-ink-100"
        >
          <div className="flex items-center gap-2 rounded-full border border-ink-700 bg-ink-900 px-3 py-1 text-xs">
            <span className="font-display font-medium text-azzurro-300 numeral tabular-nums">
              {currentIndex + 1}
            </span>
            <span className="text-ink-500">/</span>
            <span className="numeral tabular-nums text-ink-400">{slides.length}</span>
          </div>
          <span className="hidden sm:inline font-medium">{slide.label}</span>
        </button>

        <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-ink-500">
          <span className="hidden md:inline">← →</span>
          <span className="hidden md:inline">navigate</span>
          <span className="hidden md:inline">·</span>
          <span className="hidden md:inline">esc</span>
          <span className="hidden md:inline">exit</span>
        </div>

        <button
          onClick={onExit}
          className="flex items-center gap-2 rounded-lg border border-ink-700 px-3 py-1.5 text-sm text-ink-300 transition-colors hover:border-ink-500 hover:text-ink-100"
          aria-label="Exit presentation mode"
        >
          <X size={14} />
          <span className="hidden sm:inline">Exit</span>
        </button>
      </motion.header>

      {/* Slide area — scrollable container */}
      <div
        ref={contentRef}
        className="relative flex-1 overflow-y-auto"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            {slide.node}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation buttons — previous & next */}
      <motion.div
        className="pointer-events-none fixed inset-y-0 left-0 right-0 flex items-center justify-between px-3 md:px-6"
        animate={{ opacity: chromeVisible ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <button
          onClick={onPrev}
          disabled={isFirst}
          className={cn(
            'pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full border bg-ink-900/80 backdrop-blur transition-all md:h-16 md:w-16',
            isFirst
              ? 'cursor-not-allowed border-ink-800 text-ink-700'
              : 'border-ink-700 text-ink-300 hover:scale-105 hover:border-azzurro-400 hover:text-azzurro-200',
          )}
          aria-label="Previous slide"
        >
          <ChevronLeft size={22} />
        </button>
        <button
          onClick={onNext}
          disabled={isLast}
          className={cn(
            'pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full border bg-ink-900/80 backdrop-blur transition-all md:h-16 md:w-16',
            isLast
              ? 'cursor-not-allowed border-ink-800 text-ink-700'
              : 'border-ink-700 text-ink-300 hover:scale-105 hover:border-azzurro-400 hover:text-azzurro-200',
          )}
          aria-label="Next slide"
        >
          <ChevronRight size={22} />
        </button>
      </motion.div>

      {/* Bottom progress bar */}
      <motion.div
        className="pointer-events-none fixed bottom-0 left-0 right-0 h-0.5 bg-ink-800"
        animate={{ opacity: chromeVisible ? 1 : 0.3 }}
      >
        <motion.div
          className="h-full bg-gradient-to-r from-azzurro-600 to-azzurro-300"
          initial={false}
          animate={{ width: `${((currentIndex + 1) / slides.length) * 100}%` }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        />
      </motion.div>

      {/* TOC overlay */}
      <AnimatePresence>
        {showToc && (
          <motion.div
            className="fixed inset-0 z-10 flex items-center justify-center bg-ink-950/95 backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowToc(false)}
          >
            <div className="w-full max-w-4xl p-6" onClick={(e) => e.stopPropagation()}>
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <div className="text-xs uppercase tracking-[0.2em] text-azzurro-400 mb-1">Slides</div>
                  <h2 className="font-display text-2xl text-ink-100">Table of contents</h2>
                </div>
                <button
                  onClick={() => setShowToc(false)}
                  className="flex items-center gap-2 rounded-lg border border-ink-700 px-3 py-2 text-sm text-ink-300 hover:border-ink-500 hover:text-ink-100"
                >
                  <X size={14} />
                  Close
                </button>
              </div>
              <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-3">
                {slides.map((s, i) => {
                  const active = i === currentIndex
                  return (
                    <button
                      key={s.id}
                      onClick={() => {
                        onGoto(i)
                        setShowToc(false)
                      }}
                      className={cn(
                        'flex items-center gap-3 rounded-lg border px-4 py-3 text-left transition-all',
                        active
                          ? 'border-azzurro-500 bg-azzurro-500/10 text-azzurro-200'
                          : 'border-ink-700 bg-ink-900/40 text-ink-200 hover:border-ink-500',
                      )}
                    >
                      <span className={cn('font-display text-xl numeral tabular-nums w-8', active ? 'text-azzurro-300' : 'text-ink-500')}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="flex-1 text-sm font-medium">{s.label}</span>
                      {active && (
                        <Maximize2 size={12} className="text-azzurro-400" />
                      )}
                    </button>
                  )
                })}
              </div>
              <p className="mt-6 text-center text-xs uppercase tracking-[0.2em] text-ink-500">
                Press <span className="mono text-ink-300">T</span> to toggle · <span className="mono text-ink-300">←</span> <span className="mono text-ink-300">→</span> to navigate · <span className="mono text-ink-300">Esc</span> to exit
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
