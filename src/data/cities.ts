export interface CityData {
  key: string
  name: string
  isPrimary: boolean // Turin = true
  yieldAvg: number
  yieldRangeLow: number
  yieldRangeHigh: number
  ticketLow: number // in €k
  ticketHigh: number
  appreciation5yCagr: number
  proptechCompetition: 'very-low' | 'low' | 'medium' | 'high' | 'very-high'
  closerCostLow: number // €k/month
  closerCostHigh: number
  officeCostPerSqm: number // €/sqm/year
  universityPop: number // thousands
  techHub: 'weak' | 'medium' | 'strong' | 'very-strong'
  affluentCluster: 'low' | 'low-medium' | 'medium' | 'high' | 'very-high'
  regionalReach: boolean
  compositeScore: number
  notes: string
}

export const ITALY_CITIES: CityData[] = [
  {
    key: 'turin',
    name: 'Turin',
    isPrimary: true,
    yieldAvg: 7.28,
    yieldRangeLow: 3.66,
    yieldRangeHigh: 9.98,
    ticketLow: 180,
    ticketHigh: 220,
    appreciation5yCagr: 4.2,
    proptechCompetition: 'very-low',
    closerCostLow: 4.5,
    closerCostHigh: 5.5,
    officeCostPerSqm: 220,
    universityPop: 105,
    techHub: 'strong',
    affluentCluster: 'medium',
    regionalReach: true,
    compositeScore: 4.3,
    notes: 'Stellantis HQ + CDP Venture + OGR Tech Hub. Casavo retreat = PropTech vacuum. Yield + ticket fit your ICP perfectly.',
  },
  {
    key: 'bologna',
    name: 'Bologna',
    isPrimary: false,
    yieldAvg: 5.75,
    yieldRangeLow: 4.5,
    yieldRangeHigh: 7.0,
    ticketLow: 230,
    ticketHigh: 280,
    appreciation5yCagr: 3.5,
    proptechCompetition: 'low',
    closerCostLow: 5.0,
    closerCostHigh: 6.0,
    officeCostPerSqm: 260,
    universityPop: 85,
    techHub: 'medium',
    affluentCluster: 'medium',
    regionalReach: true,
    compositeScore: 3.8,
    notes: 'UniBo ecosystem + Lamborghini/Ducati. Homepal already has Intesa + BPER partnership = PropTech density higher. Yield marginally fails 6%.',
  },
  {
    key: 'florence',
    name: 'Florence',
    isPrimary: false,
    yieldAvg: 6.24,
    yieldRangeLow: 4.5,
    yieldRangeHigh: 8.5,
    ticketLow: 280,
    ticketHigh: 350,
    appreciation5yCagr: 3.0,
    proptechCompetition: 'low',
    closerCostLow: 5.5,
    closerCostHigh: 6.5,
    officeCostPerSqm: 310,
    universityPop: 52,
    techHub: 'weak',
    affluentCluster: 'high',
    regionalReach: true,
    compositeScore: 3.5,
    notes: 'Expat-retiree dominant investor market. Ticket too high for affluent-not-UHNWI ICP. Yields pass but ICP mismatch.',
  },
  {
    key: 'naples',
    name: 'Naples',
    isPrimary: false,
    yieldAvg: 7.27,
    yieldRangeLow: 3.65,
    yieldRangeHigh: 12.92,
    ticketLow: 140,
    ticketHigh: 200,
    appreciation5yCagr: 1.5,
    proptechCompetition: 'medium',
    closerCostLow: 4.0,
    closerCostHigh: 5.0,
    officeCostPerSqm: 190,
    universityPop: 95,
    techHub: 'medium',
    affluentCluster: 'low',
    regionalReach: false,
    compositeScore: 3.0,
    notes: 'San Giovanni a Teduccio tech hub emerging. Ticket too small (140-200k) — below your ICP bottom. High yield but thin affluent cluster.',
  },
  {
    key: 'bari',
    name: 'Bari',
    isPrimary: false,
    yieldAvg: 7.0,
    yieldRangeLow: 5.0,
    yieldRangeHigh: 10.0,
    ticketLow: 130,
    ticketHigh: 190,
    appreciation5yCagr: 2.0,
    proptechCompetition: 'low',
    closerCostLow: 3.5,
    closerCostHigh: 4.5,
    officeCostPerSqm: 170,
    universityPop: 62,
    techHub: 'weak',
    affluentCluster: 'low',
    regionalReach: false,
    compositeScore: 2.9,
    notes: 'MB Tech limited tech presence. Cheapest talent but tickets and affluent cluster too weak. Viable for Y3+ expansion, not entry.',
  },
  {
    key: 'milan',
    name: 'Milan',
    isPrimary: false,
    yieldAvg: 5.32,
    yieldRangeLow: 2.89,
    yieldRangeHigh: 6.72,
    ticketLow: 290,
    ticketHigh: 400,
    appreciation5yCagr: 4.0,
    proptechCompetition: 'very-high',
    closerCostLow: 7.0,
    closerCostHigh: 8.5,
    officeCostPerSqm: 650,
    universityPop: 195,
    techHub: 'very-strong',
    affluentCluster: 'very-high',
    regionalReach: true,
    compositeScore: 3.2,
    notes: 'Casavo HQ, Dove.it + 20+ local PropTech. Yield FAILS 6% threshold. Ticket too high. Use Milan for talent access (ex-Casavo hires) + Y2 institutional outreach only.',
  },
]
