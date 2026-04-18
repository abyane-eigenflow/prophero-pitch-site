export interface GTMPhase {
  phase: 'Phase 1' | 'Phase 2' | 'Phase 3'
  label: string
  period: string
  budget: string
  cities: string[]
  summary: string
  keyMoves: string[]
}

export const GTM_PHASES: GTMPhase[] = [
  {
    phase: 'Phase 1',
    label: 'Desktop + Soft Launch',
    period: 'Q4-2026 → Q2-2027',
    budget: '$140k',
    cities: ['Turin (primary)', 'Milan (talent only)'],
    summary: "Legal entity live. First 2 Closers + Country Manager hired. 5 commercialista partnerships activated. 120 Engagements target (Y1 total).",
    keyMoves: [
      'Hire 1 Country Manager (Turin, ex-Casavo target) Month 0-2',
      'Hire 2 Closers + 1 SDR Month 2-5',
      'Validate commercialista legal framework with ODCEC Torino + Chiomenti',
      '2 local RE agencies Turin + 1 Milan + 1 Bologna onboarded',
      '2 renovation contractors per city signed',
    ],
  },
  {
    phase: 'Phase 2',
    label: 'Build',
    period: 'Q3-2027 → Q4-2028',
    budget: '$380k',
    cities: ['Turin HQ', 'Bologna', 'Naples', 'Bari'],
    summary: "Scale to 4 Closers + 2 SDRs + Supply Manager. Commercialista channel reaches 35% of leads by Y2. 400 Engagements Y2.",
    keyMoves: [
      'Expand to 4 Closers total, 2 SDRs, full-time Supply Manager',
      'Add Bologna + Naples + Bari as active markets',
      'Commercialista partnerships reach 20 (Turin/Bologna/Milan)',
      'Launch Italian-language AI Wealth Advisor v1',
      'First cross-sell campaigns to existing Spain/AU/IE user base',
    ],
  },
  {
    phase: 'Phase 3',
    label: 'Scale',
    period: '2029',
    budget: '$680k',
    cities: ['Full 7-city coverage + peripheral clusters'],
    summary: "7 Closers, 3 SDRs, full Country Ops. 900 Engagements Y3. Launch institutional B2B + evaluate Country 6 (UAE scoping).",
    keyMoves: [
      '7 Closers, 3 SDRs, full Country Marketing Manager',
      'Florence + peripheral clusters (Lake Como, Genova, Puglia)',
      'Institutional channel via Assogestioni family-office network',
      'Cross-sell Italy inventory to Spain/AU user base (234 Spanish clients already invested in Indonesia — precedent exists)',
      'UAE deep-dive scoping for Country 6 launch 2030',
    ],
  },
]

export interface HiringRow {
  role: string
  timing: string
  monthlyCost: string
  channel: string
  fallback: string
}

export const HIRING_PLAN: HiringRow[] = [
  {
    role: 'Country Manager',
    timing: 'Month 0-2',
    monthlyCost: '€13k (base + variable)',
    channel: 'LinkedIn Recruiter + ex-Casavo Milan target list (~50 names)',
    fallback: 'Heidrick & Struggles Milan executive search (~€30k fee, +6 weeks)',
  },
  {
    role: 'Closer #1 (Turin)',
    timing: 'Month 2-4',
    monthlyCost: '€7.5k (base + variable)',
    channel: 'LinkedIn + PageGroup Italy + ex-Casavo Closer network',
    fallback: 'Subito Lavoro + LinkedIn Jobs (~3 months)',
  },
  {
    role: 'Closer #2 (Milan-satellite)',
    timing: 'Month 3-5',
    monthlyCost: '€7.5k (Milan premium)',
    channel: 'Same + InfoJobs Italia',
    fallback: 'Same as above',
  },
  {
    role: 'SDR (remote Italy-wide)',
    timing: 'Month 4-5',
    monthlyCost: '€3.2k',
    channel: 'Glassdoor Italy + LinkedIn + Cornerstone',
    fallback: 'Internal referral from Spain team (bilingual EN/ES/IT profile)',
  },
  {
    role: 'Supply / Partnerships Manager',
    timing: 'Month 4+ (contract)',
    monthlyCost: '€4.5k',
    channel: 'Ex-Casavo supply ops team (Milan)',
    fallback: 'Ex-Gruppo Tecnocasa mid-level manager',
  },
]

export interface LegalStep {
  step: string
  timeline: string
  cost: string
  note: string
}

export const LEGAL_SETUP: LegalStep[] = [
  {
    step: 'Italian notaio (srl constitution)',
    timeline: 'Month -3, 2-3 weeks',
    cost: '€2-3k',
    note: 'Standard srl with €10k social capital (paid-in, recoverable as working capital)',
  },
  {
    step: 'P.IVA (VAT registration)',
    timeline: 'Month -2, 1-2 weeks',
    cost: '€0',
    note: 'Agenzia delle Entrate — free. Required for any commercial activity.',
  },
  {
    step: 'Camera di Commercio registration (REA)',
    timeline: 'Month -2, 2-4 weeks',
    cost: '€200-400',
    note: 'Chamber registration enables B2B contracts',
  },
  {
    step: 'INPS + INAIL employer setup',
    timeline: 'Month -1, 2-3 weeks',
    cost: '€0 (but 32% social loading on salaries)',
    note: 'Required before first hire',
  },
  {
    step: 'Commercialista retainer (Italian tax compliance)',
    timeline: 'Month -1',
    cost: '€500-800/month',
    note: 'Turin-based firm with srl + foreign-parent expertise',
  },
  {
    step: 'Legal counsel (Chiomenti / Tonucci / BonelliErede Torino)',
    timeline: 'Month -1',
    cost: '€15-25k Year 1',
    note: 'ODCEC framework validation + employment law + GDPR',
  },
]

export const CHANNEL_MIX_FORECAST = [
  { channel: 'Paid marketing', y1: 45, y2: 30, y3: 25 },
  { channel: 'Commercialista B2B2C', y1: 18, y2: 35, y3: 40 },
  { channel: 'Organic / SEO', y1: 5, y2: 10, y3: 15 },
  { channel: 'C2C referrals', y1: 5, y2: 12, y3: 15 },
  { channel: 'Ambassador / Influencer', y1: 5, y2: 8, y3: 10 },
  { channel: 'Family & friends', y1: 3, y2: 5, y3: 5 },
  { channel: 'Repeat buy', y1: 0, y2: 0, y3: 5 },
  { channel: 'Cross-sell existing users', y1: 17, y2: 5, y3: 3 },
  { channel: 'App / other', y1: 2, y2: 3, y3: 2 },
]
