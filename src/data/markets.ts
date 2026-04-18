export interface MarketCriterion {
  label: string
  values: {
    italy: string
    mexico: string
    uk: string
    uae: string
  }
  status?: {
    italy: 'pass' | 'partial' | 'fail'
    mexico: 'pass' | 'partial' | 'fail'
    uk: 'pass' | 'partial' | 'fail'
    uae: 'pass' | 'partial' | 'fail'
  }
}

export const MARKETS = ['italy', 'mexico', 'uk', 'uae'] as const
export type MarketKey = (typeof MARKETS)[number]

export const MARKET_LABELS: Record<MarketKey, string> = {
  italy: 'Italy',
  mexico: 'Mexico',
  uk: 'United Kingdom',
  uae: 'UAE',
}

export const MARKET_FLAGS: Record<MarketKey, string> = {
  italy: '🇮🇹',
  mexico: '🇲🇽',
  uk: '🇬🇧',
  uae: '🇦🇪',
}

export const MARKET_COLORS: Record<MarketKey, string> = {
  italy: '#009246',
  mexico: '#C8102E',
  uk: '#012169',
  uae: '#00732F',
}

export const MARKET_CRITERIA: MarketCriterion[] = [
  {
    label: 'RE investment market size (annual, USD)',
    values: {
      italy: '~$30B',
      mexico: '~$17.8B',
      uk: '~$82B',
      uae: '~$292B',
    },
  },
  {
    label: 'Gross rental yield (≥6% threshold)',
    values: {
      italy: 'Partial — Turin 7.3%, Naples 7.3%, Bari ~7%, Florence 6.2%; Milan 5.3% FAIL',
      mexico: 'PASS — national 6.06%, Monterrey 6.76%, Mérida 6.64%',
      uk: 'Partial — Sunderland 8.9%, Manchester 6.5%; London 4.2% FAIL',
      uae: 'Partial — JVC 7–8.5%, RAK 7–9%; Marina/Palm 4.5–6.0% FAIL',
    },
    status: { italy: 'partial', mexico: 'pass', uk: 'partial', uae: 'partial' },
  },
  {
    label: '5-yr capital appreciation CAGR (≥6%?)',
    values: {
      italy: 'FAIL — ~2.9% CAGR',
      mexico: 'PASS (MXN) — 8–10% nominal; USD-adjusted 5–7%',
      uk: 'FAIL — ~3.4% CAGR',
      uae: 'PASS — apartments 11%, villas 18% CAGR',
    },
    status: { italy: 'fail', mexico: 'pass', uk: 'fail', uae: 'pass' },
  },
  {
    label: 'Digital adoption in RE',
    values: {
      italy: 'Medium — notary deed in-person mandatory',
      mexico: 'Medium — >90% cash market',
      uk: 'Very High — JLL Transparency top 3',
      uae: 'Very High — crypto payments legal',
    },
  },
  {
    label: 'International investor demand',
    values: {
      italy: 'Medium — 7% retiree regime',
      mexico: 'Low — US retiree clusters',
      uk: 'High but declining — 11% → 6% post-Brexit',
      uae: 'Very High — India 22%, UK 17%, Russia 9%',
    },
  },
  {
    label: 'PropTech competitive density (full-stack)',
    values: {
      italy: 'Low (vacuum) — Casavo distressed',
      mexico: 'Low — La Haus retreating',
      uk: 'Very High — GetGround occupies exact niche',
      uae: 'Medium-High — Huspy, Stake, PRYPCO',
    },
  },
  {
    label: 'Regulatory & tax stance',
    values: {
      italy: 'Mixed — 26% CGT, renovation bonus closing',
      mexico: 'Hostile — 25% flat withholding on gross rent',
      uk: 'Hostile — 7% SDLT, Section 24, Renters Rights Bill',
      uae: 'Best-in-class — 0% CGT, 0% income tax',
    },
  },
  {
    label: 'FX risk (USD P&L reporting)',
    values: {
      italy: 'EUR/USD vol ~8-10%; natural hedge',
      mexico: 'MXN/USD vol ~12-14%; political risk',
      uk: 'GBP/USD vol ~9.8%; Brexit residual',
      uae: 'Zero — AED pegged USD since 1997',
    },
  },
  {
    label: 'Synergy with existing Spain/EU ops',
    values: {
      italy: 'Very High — language, EU legal, BBVA/InvestEU',
      mexico: 'Medium — Spanish language; fideicomiso build',
      uk: 'Medium — EU lost post-Brexit',
      uae: 'Low — Arabic/English; DMCC from scratch',
    },
  },
  {
    label: 'Budget fit ($700k–$1M Y1 entry)',
    values: {
      italy: 'YES — Y1 burn $556k',
      mexico: 'YES — but FX hedge cost $150-250k/yr',
      uk: 'NO — Y1 payroll alone $800k',
      uae: 'Borderline — DMCC + Dubai team $500-700k',
    },
    status: { italy: 'pass', mexico: 'pass', uk: 'fail', uae: 'partial' },
  },
]

// Scoring per criterion weight (1-5 scale, higher = better fit)
export interface MarketScores {
  marketResearch: number
  strategicFit: number
  financialRealism: number
  clarityNarrative: number
  defensibilityQA: number
}

export const MARKET_SCORES: Record<MarketKey, MarketScores> = {
  italy: {
    marketResearch: 3.5,
    strategicFit: 4.5,
    financialRealism: 4.0,
    clarityNarrative: 4.5,
    defensibilityQA: 4.0,
  },
  mexico: {
    marketResearch: 3.0,
    strategicFit: 3.0,
    financialRealism: 3.0,
    clarityNarrative: 3.0,
    defensibilityQA: 2.5,
  },
  uk: {
    marketResearch: 4.0,
    strategicFit: 2.0,
    financialRealism: 1.5,
    clarityNarrative: 3.5,
    defensibilityQA: 2.0,
  },
  uae: {
    marketResearch: 4.5,
    strategicFit: 1.5,
    financialRealism: 3.0,
    clarityNarrative: 3.5,
    defensibilityQA: 2.5,
  },
}

// Alternative scoring systems per scenario (for Widget 1)
export interface ScoringScenario {
  key: string
  label: string
  description: string
  weights: MarketScores
  winner: MarketKey
}

// Scenario A — Finance weighted (CFO view)
export const FINANCE_SCORES: Record<MarketKey, MarketScores> = {
  italy: { marketResearch: 4.5, strategicFit: 4.0, financialRealism: 3.5, clarityNarrative: 3.0, defensibilityQA: 3.5 },
  mexico: { marketResearch: 3.0, strategicFit: 3.0, financialRealism: 1.5, clarityNarrative: 3.0, defensibilityQA: 2.0 },
  uk: { marketResearch: 1.5, strategicFit: 1.5, financialRealism: 3.0, clarityNarrative: 4.5, defensibilityQA: 2.0 },
  uae: { marketResearch: 3.5, strategicFit: 3.5, financialRealism: 5.0, clarityNarrative: 4.0, defensibilityQA: 4.5 },
}

export const OPERATOR_SCORES: Record<MarketKey, MarketScores> = {
  italy: { marketResearch: 5.0, strategicFit: 5.0, financialRealism: 4.5, clarityNarrative: 4.0, defensibilityQA: 4.0 },
  mexico: { marketResearch: 3.5, strategicFit: 5.0, financialRealism: 3.5, clarityNarrative: 3.5, defensibilityQA: 3.0 },
  uk: { marketResearch: 2.5, strategicFit: 3.0, financialRealism: 2.0, clarityNarrative: 2.0, defensibilityQA: 2.5 },
  uae: { marketResearch: 2.0, strategicFit: 2.0, financialRealism: 2.5, clarityNarrative: 2.0, defensibilityQA: 3.0 },
}

export const INVESTOR_SCORES: Record<MarketKey, MarketScores> = {
  italy: { marketResearch: 3.0, strategicFit: 4.0, financialRealism: 4.0, clarityNarrative: 3.5, defensibilityQA: 3.5 },
  mexico: { marketResearch: 2.5, strategicFit: 3.5, financialRealism: 3.5, clarityNarrative: 3.0, defensibilityQA: 1.5 },
  uk: { marketResearch: 4.5, strategicFit: 2.5, financialRealism: 1.5, clarityNarrative: 4.5, defensibilityQA: 3.0 },
  uae: { marketResearch: 4.5, strategicFit: 4.5, financialRealism: 4.5, clarityNarrative: 4.5, defensibilityQA: 4.0 },
}

export interface CriterionConfig {
  key: keyof MarketScores
  label: string
  defaultWeight: number
}

export const CRITERIA_CONFIG: CriterionConfig[] = [
  { key: 'marketResearch', label: 'Market research', defaultWeight: 25 },
  { key: 'strategicFit', label: 'Strategic fit', defaultWeight: 20 },
  { key: 'financialRealism', label: 'Financial realism', defaultWeight: 25 },
  { key: 'clarityNarrative', label: 'Clarity & narrative', defaultWeight: 15 },
  { key: 'defensibilityQA', label: 'Defensibility in Q&A', defaultWeight: 15 },
]

export const WEIGHT_PRESETS = {
  bc1: {
    label: 'Brief weights',
    description: 'The case-brief scoring weights',
    weights: { marketResearch: 25, strategicFit: 20, financialRealism: 25, clarityNarrative: 15, defensibilityQA: 15 },
  },
  cfo: {
    label: 'CFO view',
    description: 'Capital efficiency & financial path',
    weights: { marketResearch: 15, strategicFit: 15, financialRealism: 40, clarityNarrative: 10, defensibilityQA: 20 },
  },
  operator: {
    label: 'Operator view',
    description: 'Model fit & execution reality',
    weights: { marketResearch: 10, strategicFit: 40, financialRealism: 20, clarityNarrative: 10, defensibilityQA: 20 },
  },
  investor: {
    label: 'Investor view',
    description: 'TAM, growth, exit narrative',
    weights: { marketResearch: 35, strategicFit: 10, financialRealism: 15, clarityNarrative: 25, defensibilityQA: 15 },
  },
}
