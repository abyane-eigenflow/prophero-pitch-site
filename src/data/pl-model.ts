// Italy 3-year P&L model
// Pure calculation engine — inputs produce deterministic outputs
// Matches base case in the strategic analysis markdown §6

export interface PLInputs {
  // FX
  eurUsd: number // default 1.1686

  // Volume drivers
  closersY1: number
  closersY2: number
  closersY3: number
  engPerCloserMonthY1: number // Italy ramp Y1
  engPerCloserMonthY2: number
  engPerCloserMonthY3: number

  // Revenue mix
  engToExcConversion: number // 0.73
  excToSettlementConversion: number // 0.90
  propertyBuyingFeeEur: number // 7500
  renovationUptakeY1: number // 0.45
  renovationUptakeY2: number // 0.55
  renovationUptakeY3: number // 0.60
  renovationFeeEur: number // 15000
  furnishingPctOfReno: number // 0.28
  subscriptionMonthlyEur: number // 65
  mortgageMonthlyEur: number // 40
  mortgageAttachRate: number // 0.60
  subscriptionRetentionAnnual: number // 0.85

  // Channel mix + CAC (USD per engagement by channel)
  paidShareY1: number // 0.45
  paidShareY2: number // 0.30
  paidShareY3: number // 0.30
  commercialistaShareY1: number // 0.18
  commercialistaShareY2: number // 0.30 (base) to 0.40 (upside)
  commercialistaShareY3: number // 0.40
  paidCacY1Usd: number // 9000 per paid eng Y1
  paidCacY2Usd: number // 9500 per paid eng Y2
  paidCacY3Usd: number // 4000 per paid eng Y3 (brand established)
  commercialistaCacUsd: number // 1050 per commercialista eng
  otherCacUsdY1: number // 800
  otherCacUsdY2: number // 1000
  otherCacUsdY3: number // 1037

  // Cost structure
  costOfSalesPct: number // 0.64
  opsPctY1: number // 0.10
  opsPctY2: number // 0.09
  opsPctY3: number // 0.08
  otherCorporatePct: number // 0.07
  salesTeamCompY1Usd: number // 153k
  salesTeamCompY2Usd: number // 405k
  salesTeamCompY3Usd: number // 1080k
  capexY1Usd: number // 140k
  capexY2Usd: number // 230k
  capexY3Usd: number // 560k
  workingCapPctRevenueY1: number // 0.01
  workingCapPctRevenueY2: number // 0.007
  workingCapPctRevenueY3: number // 0.006

  // Tax
  italyCorpTaxRate: number // 0.279 (IRES 24% + IRAP 3.9%)
  capexDepreciationYears: number // 3
}

export interface PLYearOutput {
  year: number
  engagements: number
  exchanges: number
  settlements: number
  avgActiveUsers: number

  // Revenue breakdown EUR
  propertyBuyingEur: number
  renovationEur: number
  furnishingEur: number
  subscriptionEur: number
  mortgageEur: number
  totalRevenueEur: number

  // USD lines
  totalRevenueUsd: number
  costOfSalesUsd: number
  grossProfitUsd: number
  grossMarginPct: number
  opsCostsUsd: number
  marketingSalesUsd: number
  paidMarketingUsd: number
  commercialistaCommissionsUsd: number
  otherAcquisitionUsd: number
  salesTeamCompUsd: number
  impliedBlendedCacUsd: number
  otherCorporateUsd: number
  ebitdaUsd: number
  ebitdaMarginPct: number
  depreciationUsd: number
  ebitUsd: number
  taxUsd: number
  netIncomeUsd: number
  capexUsd: number
  workingCapChangeUsd: number
  fcfUsd: number
}

export interface PLOutput {
  year1: PLYearOutput
  year2: PLYearOutput
  year3: PLYearOutput
  cumulative3YFcf: number
  cumulativeActiveUsersY3: number
}

export const DEFAULT_PL_INPUTS: PLInputs = {
  eurUsd: 1.1686,
  closersY1: 2,
  closersY2: 4,
  closersY3: 7,
  engPerCloserMonthY1: 5,
  engPerCloserMonthY2: 8.33, // 400 / 4 / 12
  engPerCloserMonthY3: 10.71, // 900 / 7 / 12
  engToExcConversion: 0.73,
  excToSettlementConversion: 0.90,
  propertyBuyingFeeEur: 7500,
  renovationUptakeY1: 0.45,
  renovationUptakeY2: 0.55,
  renovationUptakeY3: 0.60,
  renovationFeeEur: 15000,
  furnishingPctOfReno: 0.28,
  subscriptionMonthlyEur: 65,
  mortgageMonthlyEur: 40,
  mortgageAttachRate: 0.60,
  subscriptionRetentionAnnual: 0.85,
  paidShareY1: 0.45,
  paidShareY2: 0.30,
  paidShareY3: 0.30,
  commercialistaShareY1: 0.18,
  commercialistaShareY2: 0.35,
  commercialistaShareY3: 0.40,
  paidCacY1Usd: 9000,
  paidCacY2Usd: 10200,
  paidCacY3Usd: 4000,
  commercialistaCacUsd: 1050,
  otherCacUsdY1: 800,
  otherCacUsdY2: 1000,
  otherCacUsdY3: 1037,
  costOfSalesPct: 0.64,
  opsPctY1: 0.10,
  opsPctY2: 0.09,
  opsPctY3: 0.08,
  otherCorporatePct: 0.07,
  salesTeamCompY1Usd: 153,
  salesTeamCompY2Usd: 405,
  salesTeamCompY3Usd: 1080,
  capexY1Usd: 140,
  capexY2Usd: 230,
  capexY3Usd: 560,
  workingCapPctRevenueY1: 0.01,
  workingCapPctRevenueY2: 0.007,
  workingCapPctRevenueY3: 0.006,
  italyCorpTaxRate: 0.279,
  capexDepreciationYears: 3,
}

// Preset scenarios (widget buttons)
export const SCENARIO_PRESETS = {
  downside: {
    label: 'Downside',
    description: 'Closer 7 Eng/mo · commercialista stalls 20% · CAC stuck high',
    overrides: {
      engPerCloserMonthY3: 7,
      commercialistaShareY2: 0.15,
      commercialistaShareY3: 0.20,
      paidCacY3Usd: 7500,
    } as Partial<PLInputs>,
  },
  base: {
    label: 'Base case',
    description: 'Base assumptions — commercialista 35-40% · Closer 10.7 Eng/mo',
    overrides: {} as Partial<PLInputs>,
  },
  upside: {
    label: 'Upside',
    description: 'Closer 13 Eng/mo · commercialista 50% · CAC compresses',
    overrides: {
      engPerCloserMonthY3: 13,
      commercialistaShareY2: 0.45,
      commercialistaShareY3: 0.50,
      paidCacY3Usd: 2500,
    } as Partial<PLInputs>,
  },
}

export function calculatePL(inputs: PLInputs = DEFAULT_PL_INPUTS): PLOutput {
  const year1 = calculateYear(inputs, 1)
  const year2 = calculateYear(inputs, 2, year1)
  const year3 = calculateYear(inputs, 3, year2)

  const cumulative3YFcf = year1.fcfUsd + year2.fcfUsd + year3.fcfUsd

  return {
    year1,
    year2,
    year3,
    cumulative3YFcf,
    cumulativeActiveUsersY3: Math.round(year3.avgActiveUsers * 1.5),
  }
}

function calculateYear(
  inputs: PLInputs,
  year: 1 | 2 | 3,
  prevYear?: PLYearOutput,
): PLYearOutput {
  const closers =
    year === 1 ? inputs.closersY1 : year === 2 ? inputs.closersY2 : inputs.closersY3
  const engPerCloserMonth =
    year === 1
      ? inputs.engPerCloserMonthY1
      : year === 2
        ? inputs.engPerCloserMonthY2
        : inputs.engPerCloserMonthY3
  const renovationUptake =
    year === 1
      ? inputs.renovationUptakeY1
      : year === 2
        ? inputs.renovationUptakeY2
        : inputs.renovationUptakeY3
  const paidShare =
    year === 1 ? inputs.paidShareY1 : year === 2 ? inputs.paidShareY2 : inputs.paidShareY3
  const commercialistaShare =
    year === 1
      ? inputs.commercialistaShareY1
      : year === 2
        ? inputs.commercialistaShareY2
        : inputs.commercialistaShareY3
  const otherShare = 1 - paidShare - commercialistaShare
  const opsPct =
    year === 1 ? inputs.opsPctY1 : year === 2 ? inputs.opsPctY2 : inputs.opsPctY3
  const salesTeamComp =
    year === 1
      ? inputs.salesTeamCompY1Usd
      : year === 2
        ? inputs.salesTeamCompY2Usd
        : inputs.salesTeamCompY3Usd
  const capex =
    year === 1 ? inputs.capexY1Usd : year === 2 ? inputs.capexY2Usd : inputs.capexY3Usd
  const paidCacPerEng =
    year === 1 ? inputs.paidCacY1Usd : year === 2 ? inputs.paidCacY2Usd : inputs.paidCacY3Usd
  const otherCacPerEng =
    year === 1 ? inputs.otherCacUsdY1 : year === 2 ? inputs.otherCacUsdY2 : inputs.otherCacUsdY3

  // Volume cascade
  const engagements = Math.round(closers * engPerCloserMonth * 12)
  const exchanges = Math.round(engagements * inputs.engToExcConversion)
  const settlements = Math.round(exchanges * inputs.excToSettlementConversion)

  // Active users: cumulative with retention
  const startUsers = prevYear ? Math.round(prevYear.avgActiveUsers * 2 - (prevYear.settlements / 2)) : 0
  const endUsers = prevYear
    ? Math.round(prevYear.settlements + settlements + (prevYear.avgActiveUsers - prevYear.settlements / 2) * inputs.subscriptionRetentionAnnual)
    : Math.round(settlements * 0.5) // first year half-year ramp
  const avgActiveUsers = year === 1 ? Math.round(settlements / 2) : Math.round((startUsers + endUsers) / 2)

  // Revenue build (EUR thousands)
  const propertyBuyingEur = (settlements * inputs.propertyBuyingFeeEur) / 1000
  const renovationEur = (settlements * renovationUptake * inputs.renovationFeeEur) / 1000
  const furnishingEur = renovationEur * inputs.furnishingPctOfReno
  const subscriptionEur = (avgActiveUsers * inputs.subscriptionMonthlyEur * 12) / 1000
  const mortgageEur =
    (avgActiveUsers * inputs.mortgageAttachRate * inputs.mortgageMonthlyEur * 12) / 1000
  const totalRevenueEur =
    propertyBuyingEur + renovationEur + furnishingEur + subscriptionEur + mortgageEur

  // USD conversion (in $k)
  const totalRevenueUsd = totalRevenueEur * inputs.eurUsd

  // P&L lines
  const costOfSalesUsd = totalRevenueUsd * inputs.costOfSalesPct
  const grossProfitUsd = totalRevenueUsd - costOfSalesUsd
  const grossMarginPct = grossProfitUsd / totalRevenueUsd

  const opsCostsUsd = totalRevenueUsd * opsPct

  // Marketing split (bottom-up)
  const paidEng = engagements * paidShare
  const commercialistaEng = engagements * commercialistaShare
  const otherEng = engagements * otherShare

  const paidMarketingUsd = (paidEng * paidCacPerEng) / 1000
  const commercialistaCommissionsUsd = (commercialistaEng * inputs.commercialistaCacUsd) / 1000
  const otherAcquisitionUsd = (otherEng * otherCacPerEng) / 1000
  const totalAcquisitionUsd =
    paidMarketingUsd + commercialistaCommissionsUsd + otherAcquisitionUsd
  const marketingSalesUsd = totalAcquisitionUsd + salesTeamComp
  const impliedBlendedCacUsd =
    engagements > 0 ? (totalAcquisitionUsd * 1000) / engagements : 0

  const otherCorporateUsd = totalRevenueUsd * inputs.otherCorporatePct

  const ebitdaUsd = grossProfitUsd - opsCostsUsd - marketingSalesUsd - otherCorporateUsd
  const ebitdaMarginPct = totalRevenueUsd > 0 ? ebitdaUsd / totalRevenueUsd : 0

  // D&A: straight-line over 3 years across all prior CAPEX
  let depreciationUsd = 0
  if (year >= 1) depreciationUsd += inputs.capexY1Usd / inputs.capexDepreciationYears
  if (year >= 2) depreciationUsd += inputs.capexY2Usd / inputs.capexDepreciationYears
  if (year >= 3) depreciationUsd += inputs.capexY3Usd / inputs.capexDepreciationYears

  const ebitUsd = ebitdaUsd - depreciationUsd
  const taxUsd = ebitUsd > 0 ? ebitUsd * inputs.italyCorpTaxRate : 0
  const netIncomeUsd = ebitUsd - taxUsd

  const capexUsd = capex
  const wcPct =
    year === 1
      ? inputs.workingCapPctRevenueY1
      : year === 2
        ? inputs.workingCapPctRevenueY2
        : inputs.workingCapPctRevenueY3
  const workingCapChangeUsd = totalRevenueUsd * wcPct
  // FCF = EBITDA - CAPEX - ΔWC (using EBITDA convention for pitch clarity; tax is 0 in loss years)
  const fcfUsd = ebitdaUsd - capexUsd - workingCapChangeUsd

  return {
    year,
    engagements,
    exchanges,
    settlements,
    avgActiveUsers,
    propertyBuyingEur,
    renovationEur,
    furnishingEur,
    subscriptionEur,
    mortgageEur,
    totalRevenueEur,
    totalRevenueUsd,
    costOfSalesUsd,
    grossProfitUsd,
    grossMarginPct,
    opsCostsUsd,
    marketingSalesUsd,
    paidMarketingUsd,
    commercialistaCommissionsUsd,
    otherAcquisitionUsd,
    salesTeamCompUsd: salesTeamComp,
    impliedBlendedCacUsd,
    otherCorporateUsd,
    ebitdaUsd,
    ebitdaMarginPct,
    depreciationUsd,
    ebitUsd,
    taxUsd,
    netIncomeUsd,
    capexUsd,
    workingCapChangeUsd,
    fcfUsd,
  }
}

// Unit economics
export interface UnitEconomics {
  propertyBuyingFeeEur: number
  renovationExpectedEur: number
  furnishingExpectedEur: number
  subscriptionTotalEur: number
  mortgageTotalEur: number
  ltvEur: number
  ltvUsd: number
  cacY1Usd: number
  cacY3Usd: number
  ltvCacY1: number
  ltvCacY3: number
  cacPaybackMonths: number
}

export function calculateUnitEconomics(
  inputs: PLInputs = DEFAULT_PL_INPUTS,
  year: 1 | 2 | 3 = 3,
): UnitEconomics {
  const uptake =
    year === 1
      ? inputs.renovationUptakeY1
      : year === 2
        ? inputs.renovationUptakeY2
        : inputs.renovationUptakeY3
  const retention = inputs.subscriptionRetentionAnnual

  const propertyBuyingFeeEur = inputs.propertyBuyingFeeEur
  const renovationExpectedEur = uptake * inputs.renovationFeeEur
  const furnishingExpectedEur = renovationExpectedEur * inputs.furnishingPctOfReno

  const annualRecurringEur =
    inputs.subscriptionMonthlyEur * 12 +
    inputs.mortgageAttachRate * inputs.mortgageMonthlyEur * 12

  // Retention curve over 5 years
  let subTotal = 0
  let y = 1
  while (y <= 5) {
    subTotal += annualRecurringEur * Math.pow(retention, y - 1)
    y++
  }
  const subscriptionTotalEur = subTotal * (inputs.subscriptionMonthlyEur / (inputs.subscriptionMonthlyEur + inputs.mortgageAttachRate * inputs.mortgageMonthlyEur))
  const mortgageTotalEur = subTotal - subscriptionTotalEur

  const ltvEur =
    propertyBuyingFeeEur + renovationExpectedEur + furnishingExpectedEur + subTotal
  const ltvUsd = ltvEur * inputs.eurUsd / 1 // already in EUR

  // CAC Y1 and Y3 implied
  const pl = calculatePL(inputs)
  const cacY1Usd = pl.year1.impliedBlendedCacUsd
  const cacY3Usd = pl.year3.impliedBlendedCacUsd

  const ltvCacY1 = cacY1Usd > 0 ? ltvUsd / cacY1Usd : 0
  const ltvCacY3 = cacY3Usd > 0 ? ltvUsd / cacY3Usd : 0

  // CAC payback (on gross profit basis)
  const grossProfitPerCustomerEur =
    (propertyBuyingFeeEur + renovationExpectedEur + furnishingExpectedEur) * 0.36 // blended GM
  const monthlyGrossProfit = grossProfitPerCustomerEur / 6 // recognized over ~6 months transaction timeline
  const cacPaybackMonths = cacY3Usd / inputs.eurUsd / monthlyGrossProfit

  return {
    propertyBuyingFeeEur,
    renovationExpectedEur,
    furnishingExpectedEur,
    subscriptionTotalEur,
    mortgageTotalEur,
    ltvEur,
    ltvUsd,
    cacY1Usd,
    cacY3Usd,
    ltvCacY1,
    ltvCacY3,
    cacPaybackMonths,
  }
}
