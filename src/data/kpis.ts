export interface KPIGate {
  id: string
  month: number
  quarter: string
  label: string
  mustHaves: string[]
  killTriggers: string[]
  stretchTargets?: string[]
}

export const KPI_GATES: KPIGate[] = [
  {
    id: 'gate-m3',
    month: 3,
    quarter: 'Q1-2027',
    label: 'Gate 1 — Foundation',
    mustHaves: [
      'Legal entity srl operational: P.IVA + Camera di Commercio + INPS/INAIL',
      '1+ commercialista partnership live (fattura-di-consulenza structure validated)',
      '1 Country Manager + 1 Closer hired and ramping',
      'ODCEC Torino structural validation received in writing',
    ],
    killTriggers: [],
    stretchTargets: [
      'Notary API integration MVP live',
      '5 commercialisti under pilot MOU',
      'First 5 paid-marketing campaigns live',
    ],
  },
  {
    id: 'gate-m6',
    month: 6,
    quarter: 'Q2-2027',
    label: 'Gate 2 — Traction',
    mustHaves: [
      'Cumulative Engagements ≥ 20 (vs plan 28)',
      'Paid-channel CAC < $6,500 (vs plan $4,500-5,500)',
      'Closer team at 2 FTE fully onboarded, ramping toward 5 Eng/month',
      'Commercialista partnerships ≥ 8 (pilot + Milan expansion)',
    ],
    killTriggers: ['Cumulative Engagements < 15', 'Paid CAC > $8,000'],
    stretchTargets: ['First Y1 Settlement completed', 'Cross-sell delivering first 5 Eng'],
  },
  {
    id: 'gate-m12',
    month: 12,
    quarter: 'Q4-2027',
    label: 'Gate 3 — Y1 close',
    mustHaves: [
      'Y1 Engagements ≥ 90 (vs plan 120)',
      'Y1 revenue ≥ $1.1M (vs plan $1.54M)',
      'Y1 FCF ≥ -$700k (vs plan -$556k) — stays within $700k-1M budget',
      'Commercialista channel ≥ 15% of leads',
      'Closer productivity ≥ 4.5 Eng/month',
    ],
    killTriggers: ['Y1 Engagements < 70 — reconsider Italy, consider pivot to UAE/Country 6'],
    stretchTargets: [
      'Y1 Engagements ≥ 130',
      'Commercialista channel ≥ 25%',
      'VP International confirmed for Country 6 scoping',
    ],
  },
  {
    id: 'gate-m24',
    month: 24,
    quarter: 'Q4-2028',
    label: 'Gate 4 — Y2 close',
    mustHaves: [
      'Y2 Engagements ≥ 320 (vs plan 400)',
      'Y2 revenue ≥ $4.6M (vs plan $5.8M)',
      'Commercialista channel ≥ 25% of leads (structural)',
      'Team at 4 Closers fully ramped',
      'Cumulative burn ≤ $1.85M (vs plan $1.59M)',
    ],
    killTriggers: ['Y2 Engagements < 250'],
    stretchTargets: [
      'Y2 EBITDA approaching -$200k or better',
      'First ex-Casavo strategic acquisition (€2-5M)',
      'Country 6 scoping complete (UAE deep-dive memo)',
    ],
  },
]

export const HARD_KILL_CRITERIA = [
  'ODCEC rules against fattura-di-consulenza structure → commercialista channel dead',
  'Italian 2027 Budget eliminates renovation bonus entirely (not just reduces) → Y2-Y3 revenue -20%+',
  'Casavo post-recap pivots into same full-stack vertical with >€20M fresh funding',
  'Immobiliare.it or foreign entrant (GetGround, Huspy) launches full-stack in Italy with >€15M',
  'Group EBITDA turns negative (external macro shock) → Spain defense priority',
  'Italian Renters-Rights-equivalent Bill passes → long-term rental vertical -40%+',
]
