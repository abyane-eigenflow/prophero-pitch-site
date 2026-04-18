import { useState, useEffect, useMemo } from 'react'
import { AnimatePresence } from 'framer-motion'
import { NavDots } from '@/components/NavDots'
import { StickyReportButton } from '@/components/StickyReportButton'
import { ReportView } from '@/components/ReportView'
import { PresentModeToggle } from '@/components/PresentModeToggle'
import { PresentationView, type SlideDescriptor } from '@/components/PresentationView'
import { Hero } from '@/components/sections/Hero'
import { SpainProblem } from '@/components/sections/SpainProblem'
import { WeightingMatrix } from '@/components/sections/WeightingMatrix'
import { ItalyFunnel } from '@/components/sections/ItalyFunnel'
import { CityComparator } from '@/components/sections/CityComparator'
import { CommercialistaFlow } from '@/components/sections/CommercialistaFlow'
import { StrategicFit } from '@/components/sections/StrategicFit'
import { GoToMarketPlan } from '@/components/sections/GoToMarketPlan'
import { OrganizationalReadiness } from '@/components/sections/OrganizationalReadiness'
import { LivePLModel } from '@/components/sections/LivePLModel'
import { UnitEconomics } from '@/components/sections/UnitEconomics'
import { FiveInsights } from '@/components/sections/FiveInsights'
import { RiskMatrix } from '@/components/sections/RiskMatrix'
import { KPITimeline } from '@/components/sections/KPITimeline'
import { SourcesFooter } from '@/components/sections/SourcesFooter'

function App() {
  const [showReport, setShowReport] = useState(false)
  const [presentMode, setPresentMode] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)

  // Slides for presentation mode — order matches scroll flow
  const slides: SlideDescriptor[] = useMemo(
    () => [
      { id: 'hero', label: 'Recommendation', node: <Hero /> },
      { id: 'spain-problem', label: '4 candidates · killer chart', node: <SpainProblem /> },
      { id: 'weighting-matrix', label: 'Weighting sensitivity', node: <WeightingMatrix /> },
      { id: 'italy-funnel', label: 'Italy TAM / SAM / SOM', node: <ItalyFunnel /> },
      { id: 'city-comparator', label: 'Turin vs alternatives', node: <CityComparator /> },
      { id: 'commercialista-flow', label: 'Commercialista channel', node: <CommercialistaFlow /> },
      { id: 'strategic-fit', label: 'Strategic fit — verticals', node: <StrategicFit /> },
      { id: 'gtm-plan', label: 'Go-to-market plan', node: <GoToMarketPlan /> },
      { id: 'org-readiness', label: 'Organisational readiness', node: <OrganizationalReadiness /> },
      { id: 'live-pl-model', label: 'Live P&L model', node: <LivePLModel /> },
      { id: 'unit-economics', label: 'Unit economics', node: <UnitEconomics /> },
      { id: 'five-insights', label: '5 insights', node: <FiveInsights /> },
      { id: 'risk-matrix', label: 'Risk matrix', node: <RiskMatrix /> },
      { id: 'kpi-timeline', label: 'KPIs & kill triggers', node: <KPITimeline /> },
      { id: 'sources', label: 'Sources & methodology', node: <SourcesFooter /> },
    ],
    [],
  )

  // Lock body scroll when report or present mode is open
  useEffect(() => {
    const shouldLock = showReport || presentMode
    document.body.style.overflow = shouldLock ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [showReport, presentMode])

  // Keyboard shortcuts
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      // Global: Escape closes active overlay
      if (e.key === 'Escape') {
        if (showReport) {
          setShowReport(false)
          return
        }
        if (presentMode) {
          setPresentMode(false)
          return
        }
      }

      // Present mode navigation
      if (presentMode) {
        if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
          e.preventDefault()
          setCurrentSlide((i) => Math.min(i + 1, slides.length - 1))
        } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
          e.preventDefault()
          setCurrentSlide((i) => Math.max(i - 1, 0))
        } else if (e.key === 'Home') {
          e.preventDefault()
          setCurrentSlide(0)
        } else if (e.key === 'End') {
          e.preventDefault()
          setCurrentSlide(slides.length - 1)
        } else if (e.key.toLowerCase() === 't') {
          // T key toggles TOC — handled inside PresentationView via click
          // We dispatch a custom event-free approach: this is a reserved key
        }
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [presentMode, showReport, slides.length])

  const enterPresentMode = () => {
    setCurrentSlide(0)
    setPresentMode(true)
  }

  return (
    <div className="min-h-screen bg-ink-950 text-ink-100">
      {/* Top-of-page controls — only visible in scroll mode */}
      {!presentMode && !showReport && (
        <>
          <PresentModeToggle onClick={enterPresentMode} />
          <StickyReportButton onClick={() => setShowReport(true)} />
          <NavDots />
        </>
      )}

      {/* Normal scroll mode */}
      {!presentMode && (
        <main>
          <Hero />
          <SpainProblem />
          <WeightingMatrix />
          <ItalyFunnel />
          <CityComparator />
          <CommercialistaFlow />
          <StrategicFit />
          <GoToMarketPlan />
          <OrganizationalReadiness />
          <LivePLModel />
          <UnitEconomics />
          <FiveInsights />
          <RiskMatrix />
          <KPITimeline />
          <SourcesFooter />
        </main>
      )}

      {/* Presentation mode — renders only the current slide */}
      {presentMode && (
        <PresentationView
          slides={slides}
          currentIndex={currentSlide}
          onPrev={() => setCurrentSlide((i) => Math.max(i - 1, 0))}
          onNext={() => setCurrentSlide((i) => Math.min(i + 1, slides.length - 1))}
          onExit={() => setPresentMode(false)}
          onGoto={(i) => setCurrentSlide(i)}
        />
      )}

      {/* Full report PDF viewer */}
      <AnimatePresence>
        {showReport && <ReportView onClose={() => setShowReport(false)} />}
      </AnimatePresence>
    </div>
  )
}

export default App
