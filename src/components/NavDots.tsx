import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

interface Section {
  id: string
  label: string
}

const SECTIONS: Section[] = [
  { id: 'hero', label: 'Recommendation' },
  { id: 'spain-problem', label: '4-way' },
  { id: 'weighting-matrix', label: 'Weighting' },
  { id: 'italy-funnel', label: 'TAM/SAM/SOM' },
  { id: 'city-comparator', label: 'Turin vs…' },
  { id: 'commercialista-flow', label: 'Channel' },
  { id: 'strategic-fit', label: 'Model fit' },
  { id: 'gtm-plan', label: 'GTM plan' },
  { id: 'org-readiness', label: 'Readiness' },
  { id: 'live-pl-model', label: 'P&L' },
  { id: 'unit-economics', label: 'Unit econ' },
  { id: 'five-insights', label: 'Insights' },
  { id: 'risk-matrix', label: 'Risks' },
  { id: 'kpi-timeline', label: 'KPIs' },
  { id: 'sources', label: 'Sources' },
]

export function NavDots() {
  const [activeId, setActiveId] = useState('hero')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      { rootMargin: '-40% 0% -40% 0%', threshold: 0 },
    )

    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <nav className="fixed right-8 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-2.5 lg:flex">
      {SECTIONS.map((section) => {
        const isActive = activeId === section.id
        return (
          <a
            key={section.id}
            href={`#${section.id}`}
            className="group relative flex items-center gap-3"
          >
            <span
              className={cn(
                'absolute right-5 rounded-full bg-ink-800/90 px-3 py-1 text-[10px] uppercase tracking-[0.15em] opacity-0 transition-opacity whitespace-nowrap',
                'group-hover:opacity-100',
                isActive ? 'text-azzurro-300' : 'text-ink-300',
              )}
            >
              {section.label}
            </span>
            <span
              className={cn(
                'block h-1.5 rounded-full transition-all duration-300',
                isActive ? 'w-6 bg-azzurro-400' : 'w-1.5 bg-ink-600 group-hover:bg-ink-400',
              )}
            />
          </a>
        )
      })}
    </nav>
  )
}
