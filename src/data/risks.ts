export interface Risk {
  id: number
  title: string
  probability: 'L' | 'L-M' | 'M' | 'M-H' | 'H'
  probabilityPct: number
  impactLow: number // $k cumulative cash impact
  impactHigh: number
  mitigation: string
  mitigationCost: number // $k
  residual: 'L' | 'L-M' | 'M' | 'M-H' | 'H'
}

export const RISKS: Risk[] = [
  {
    id: 1,
    title: 'Commercialista channel non-compliant',
    probability: 'L-M',
    probabilityPct: 20,
    impactLow: -800,
    impactHigh: -1200,
    mitigation: 'Pre-launch legal validation: ODCEC Torino + Chiomenti counsel review of fattura-di-consulenza structure',
    mitigationCost: -40,
    residual: 'L',
  },
  {
    id: 2,
    title: 'Closer productivity stuck at 7 Eng/mo',
    probability: 'M',
    probabilityPct: 40,
    impactLow: -400,
    impactHigh: -700,
    mitigation: 'Commercialista channel delivers pre-qualified leads; ex-Casavo warm relationships; Month-6 fast-fail gate',
    mitigationCost: -15,
    residual: 'M',
  },
  {
    id: 3,
    title: 'Italian 2027 Budget eliminates renovation bonus',
    probability: 'L',
    probabilityPct: 15,
    impactLow: -250,
    impactHigh: -400,
    mitigation: 'Monitor Budget drafts Sep-2026; pivot narrative to "buy & hold" less bonus-dependent',
    mitigationCost: -5,
    residual: 'L',
  },
  {
    id: 4,
    title: 'Casavo post-recap re-enters full-stack',
    probability: 'L-M',
    probabilityPct: 25,
    impactLow: -500,
    impactHigh: -900,
    mitigation: 'Secure ex-Casavo hires Month 1-3 pre-recap clarity; build commercialista moat fast',
    mitigationCost: -20,
    residual: 'L',
  },
  {
    id: 5,
    title: 'Foreign entrant launches full-stack in Italy (GetGround / Huspy)',
    probability: 'L',
    probabilityPct: 15,
    impactLow: -400,
    impactHigh: -700,
    mitigation: 'Speed-to-market + Turin geographic moat + pre-built commercialista relationships',
    mitigationCost: 0,
    residual: 'L',
  },
  {
    id: 6,
    title: 'EUR crisis / sovereign debt repeat',
    probability: 'L',
    probabilityPct: 10,
    impactLow: -300,
    impactHigh: -400,
    mitigation: 'Natural hedge: EUR revenue / EUR cost offset. Net impact capped at ±$400k',
    mitigationCost: 0,
    residual: 'L',
  },
  {
    id: 7,
    title: 'VP International not hired before launch',
    probability: 'M',
    probabilityPct: 35,
    impactLow: -200,
    impactHigh: -500,
    mitigation: 'Gate VP International hire by July 2026 BEFORE Italy launch approval',
    mitigationCost: -30,
    residual: 'L-M',
  },
  {
    id: 8,
    title: 'Ex-Casavo talent inaccessible (non-compete / comp war)',
    probability: 'M',
    probabilityPct: 30,
    impactLow: -100,
    impactHigh: -250,
    mitigation: 'Heidrick & Struggles fallback search pre-contracted (€30k, +6 weeks)',
    mitigationCost: -30,
    residual: 'L',
  },
  {
    id: 9,
    title: 'Notary API / tech localisation delays 6+ months',
    probability: 'M',
    probabilityPct: 35,
    impactLow: -80,
    impactHigh: -200,
    mitigation: 'Backup Italian tech consultancy retained (Bending Spoons / similar)',
    mitigationCost: -50,
    residual: 'L-M',
  },
  {
    id: 10,
    title: 'Italian political shift (centre-left rental reform)',
    probability: 'L-M',
    probabilityPct: 25,
    impactLow: -200,
    impactHigh: -600,
    mitigation: 'Product mix flexibility: lean toward cedolare secca 21% + STR segments',
    mitigationCost: 0,
    residual: 'L-M',
  },
]
