export interface VerticalTransfer {
  vertical: string
  revenue: string
  grossMargin: string
  transferability: 'direct' | 'adapt' | 'build'
  transferEffort: string
  action: string
}

export const VERTICALS: VerticalTransfer[] = [
  {
    vertical: 'Property Buying',
    revenue: '€7,500 / transaction',
    grossMargin: '65%',
    transferability: 'direct',
    transferEffort: '2-3 months',
    action: "Fragmented agent market mirrors Spain pre-launch; 20-30% off-market inventory via notary/agent networks. Localise engagement contract + notary integration.",
  },
  {
    vertical: 'Renovation marketplace',
    revenue: '€15,000 / property',
    grossMargin: '15%',
    transferability: 'direct',
    transferEffort: '3-4 months',
    action: "Italian reno cost €540-560/sqm fits €15k SKU (40-50 sqm). Onboard 15-20 contractors per city. Leverage 36% renovation bonus as buyer USP through 2026.",
  },
  {
    vertical: 'Furnishing',
    revenue: 'Bundled (~28% of reno)',
    grossMargin: '18%',
    transferability: 'direct',
    transferEffort: '1-2 months',
    action: "Italian design ecosystem (Poliform, Cassina, IKEA Italia). STR furnishing demand strong in Florence/Rome/Milan. Partner with 2-3 wholesalers.",
  },
  {
    vertical: 'Monthly Subscription',
    revenue: '€60-70/mo (PM + Insurance)',
    grossMargin: '15%',
    transferability: 'adapt',
    transferEffort: '3-4 months',
    action: "Italy's 1978 Fair Rent Act + Renters' protections → rental default insurance is costlier. Partner with Generali or UnipolSai for local underwriter.",
  },
  {
    vertical: 'Mortgage Brokerage',
    revenue: '€40/mo trailing commission',
    grossMargin: '15%',
    transferability: 'direct',
    transferEffort: '2 months',
    action: "Italian mortgage market is intermediated (Mutui.it, Facile.it, FacilCrediti). Partner with 2-3 comparators + 3-4 direct banks.",
  },
  {
    vertical: 'AI Wealth Advisor',
    revenue: 'Included (platform core)',
    grossMargin: '—',
    transferability: 'adapt',
    transferEffort: '2-3 months',
    action: "Italian-language LLM fine-tune (GPT-4/Claude/Gemini all strong in Italian). MiFID II overlay already handled in Spain. Launch bilingual IT+EN.",
  },
]

export interface ItalySpecificBuild {
  item: string
  description: string
  budget: string
  timeline: string
}

export const ITALY_BUILDS: ItalySpecificBuild[] = [
  {
    item: 'Commercialista B2B2C infrastructure',
    description: 'Referral-compensation legal framework via ODCEC; CRM tagging; commission split model (fattura-di-consulenza). The critical channel — see Insight #2.',
    budget: '€50k',
    timeline: '2-3 months pre-launch',
  },
  {
    item: 'Italian-language AI fine-tuning',
    description: 'Wealth advisor must speak Italian natively + be tax-aware (cedolare secca, IMU, plusvalenza, renovation bonus logic, F24 forms).',
    budget: '€30-50k',
    timeline: '2-3 months',
  },
  {
    item: 'Renovation bonus calculator',
    description: 'Product USP: buyer income + property type + works quote → post-tax IRR. Embedded in AI Advisor. No competitor has this.',
    budget: '€20-40k',
    timeline: '6-8 weeks',
  },
  {
    item: 'Notary deed integration API',
    description: 'Atto notarile is mandatorily in-person (regulatory), but pre-deed document flow can be digital. Partner with Notartel or similar.',
    budget: '€60k',
    timeline: '3-4 months',
  },
]
