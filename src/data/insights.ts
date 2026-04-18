export interface Insight {
  number: number
  title: string
  hook: string
  body: string
  evidence: string[]
  risk?: string
}

export const INSIGHTS: Insight[] = [
  {
    number: 1,
    title: 'Turin, not Milan',
    hook: 'The consensus "enter Italy via Milan" is structurally wrong for your model.',
    body: "Milan's prime-ring yields are 5.32% average (low 2.89%) — failing your 6% floor — while tickets €310k+ sit outside the affluent ICP. Turin inverts this: 7.28% yield, €180-220k ticket fit, +4.2% YoY growth, and a Casavo-abandoned PropTech vacuum. Turin talent costs 30% less than Milan.",
    evidence: [
      'Turin yield 7.28% (range 3.66–9.98%) vs Milan 5.32% — GlobalPropertyGuide Q1-2026',
      'Turin median invest-grade ticket €180-220k vs Milan €310-400k — Idealista Oct-2025',
      'Casavo exited iBuying (Dec-2025 recap); Dove.it Milan-centric — OnlineMarketplaces',
      'Closer OTE Turin €55k vs Milan €85k — Glassdoor / PayScale Italy Nov-2025',
      'Stellantis HQ + CDP Venture Capital + OGR Tech Hub = investor cluster',
    ],
  },
  {
    number: 2,
    title: 'Commercialista advisory channel',
    hook: 'Structured as compliant consultancy (NOT referral commission).',
    body: "Every Italian RE transaction involving tax planning passes through a commercialista — the ODCEC professional gatekeeper. Spain has no equivalent single gatekeeper class. But pure referral commissions violate ODCEC Art 5 (Independence) + Art 8-9 (Conflict). The compliant path: fattura di consulenza — commercialista provides specific tax-feasibility deliverable per introduced client, invoiced at €300-500 flat (NOT % of transaction), with mandatory client disclosure.",
    evidence: [
      'ODCEC register: 120k+ commercialisti in Italy — ODCEC website',
      'Homepal + Intesa Sanpaolo + BPER (2023) — bank B2B2C precedent in Italy',
      'Your Spain Partnerships channel currently ~2% of 2025 deals',
      'Italy target Y2 commercialista share: 30-35% of leads at €1k-1.4k CAC',
    ],
    risk: 'Pre-launch: validate fattura structure with ODCEC Torino + Italian regulatory counsel (Chiomenti/Tonucci), €25-50k, 8-12 weeks.',
  },
  {
    number: 3,
    title: 'Closing 36% renovation bonus window',
    hook: "Q4-2026 captures the last 12 months of government-subsidized buyer demand.",
    body: "Italy's renovation tax credit drops for second-home investors (your ICP): 36% in 2026 → 30% in 2027 → expires by 2028. On a €15k renovation: €5,400 buyer-side tax credit 2026, €4,500 in 2027, zero 2028. Legitimate time-limited demand urgency — not scarcity theater, a real €900-5,400 IRR-moving delta.",
    evidence: [
      'Italy Budget Law 2026 confirmed 36% / 30% / 0% phase-out — Studio Metta Forecast',
      'Il Sole 24 Ore coverage Apr-2026 — Bonus 50%/36% ending Superbonus',
      'Core platform revenue (~70%) is bonus-independent — thesis survives even if bonus eliminated',
    ],
  },
  {
    number: 4,
    title: "Casavo's $907M failure is your hiring gift",
    hook: '50+ senior ex-Casavo Milan operators available without a salary war.',
    body: "Casavo raised $907.9M trying to be the Italian full-stack PropTech and failed on an iBuyer balance-sheet model (inventory risk, capital-intensive). Your services/marketplace model is structurally different. The asymmetry: 30% Casavo layoffs 2023 + iBuying exit 2024 + €12M recap Dec-2025 = ex-Casavo Closers, product, supply ops available for hire at ~40% below cold-market compensation. Each ex-Casavo hire brings 15-30 warm local agent relationships.",
    evidence: [
      'Casavo 30% layoffs 2023 — OnlineMarketplaces',
      'Casavo exits iBuying — OnlineMarketplaces Nov-2025',
      'Casavo recapitalization €12M Dec-2025, Exor 22% + Unicredit 11%',
      'Italian PropTech VC ecosystem scarred by Casavo — depressed comp market',
    ],
  },
  {
    number: 5,
    title: 'EU capital-stack optionality',
    hook: 'Italy unlocks InvestEU + SACE + CDP Venture paths closed to Mexico/UAE.',
    body: "V1 framing overclaimed a BBVA InvestEU facility portable at 5% with 6-9 week diligence. The honest reframe: the €2.5M BBVA Spark facility (Aug-2025) exists, and its InvestEU backing is plausible but unverified publicly. Italy operations qualify for separate InvestEU guarantee paths (6-12 month diligence), SACE export insurance, and CDP Venture Italia equity programs. Cost of capital ~8-12% all-in — better than Mexico/UAE dilutive equity alternatives.",
    evidence: [
      'BBVA Spark €2.5M Aug-2025 press release — BBVA Innovation',
      'InvestEU Regulation (EU 2021/523) — all-EU mandate applies',
      'SACE + CDP Venture Italia — domestic EU-only programs',
      'Plausible €150-450k implicit equity substitution range over 3 years',
    ],
    risk: 'Pre-pitch: verify 4-Aug-2025 BBVA release explicitly mentions InvestEU/EIF. If not, reposition purely on SACE/CDP.',
  },
]
