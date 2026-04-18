export interface Source {
  category: string
  label: string
  url?: string
  date: string
}

export const SOURCES: Source[] = [
  // Documents you provided — referenced where strictly necessary
  { category: 'Documents you provided', label: 'Business Case Brief vF', date: 'March 2026' },
  { category: 'Documents you provided', label: 'Investor teaser deck (2026)', date: '2026' },
  { category: 'Documents you provided', label: 'Operational Excel (Eng/Exc, Deal Source, CAC, Productivity, Cohorts, New Market Guidance)', date: '2026' },
  { category: 'Documents you provided', label: 'Client Distribution per Country', date: '2026' },
  { category: 'Documents you provided', label: 'Exchange to Settlement Conversion', date: '2026' },

  // External coverage / public signals
  { category: 'Public signals', label: 'Everywhere VC — Founders Everywhere: Mickael Roger', url: 'https://ideas.everywhere.vc/p/prophero-mickael-roger-founders-everywhere', date: '19 Mar 2025' },
  { category: 'Public signals', label: 'Bailador leads $25M Series A — Startup Daily', url: 'https://www.startupdaily.net/topic/funding/bailador-leads-25-million-series-a-for-real-estate-investment-proptech/', date: '19 Feb 2025' },
  { category: 'Public signals', label: 'BBVA Spark €2.5M financing — BBVA Innovation', url: 'https://www.bbva.com/en/innovation/bbva-spark-provides-e2-5-million-in-financing-for-propheros-expansion-in-spain/', date: '4 Aug 2025' },
  { category: 'Public signals', label: 'Brainsre — 35M€ 2025 revenue coverage', url: 'https://brainsre.news/prophero-supera-35-millones-de-euros-2025/', date: '19 Feb 2026' },
  { category: 'Public signals', label: 'OnlineMarketplaces — Australia cuts', date: '29 Apr 2025' },

  // Italy market
  { category: 'Italy RE', label: 'Agenzia delle Entrate OMI Observatory', url: 'https://www.agenziaentrate.gov.it/portale/web/english/real-estate-market-observatory', date: '2025' },
  { category: 'Italy RE', label: 'Nomisma Real Estate Outlook', url: 'https://www.idealista.it/en/news/property-for-sale-in-italy/2025/04/03/222159-nomisma-real-estate-outlook-for-italy', date: 'Apr 2025' },
  { category: 'Italy RE', label: 'ISTAT HPI Q1 2025', date: 'Jun 2025' },
  { category: 'Italy RE', label: 'GlobalPropertyGuide Italy rental yields', url: 'https://www.globalpropertyguide.com/europe/italy/rental-yields', date: 'Q1 2026' },
  { category: 'Italy RE', label: 'Idealista Italy price data', date: 'Oct 2025 / Feb 2026' },
  { category: 'Italy RE', label: 'Immobiliare.it market data', date: 'Mar 2026' },
  { category: 'Italy RE', label: 'Studio Metta — 2026 Italian Budget Law Forecast', url: 'https://www.studiolegalemetta.com/senza-categoria/2026-italian-budget-law-forecast/', date: '2026' },
  { category: 'Italy RE', label: 'Il Sole 24 Ore — Bonus 50%/36% 2026', url: 'https://en.ilsole24ore.com/art/home-bonus-all-50-36percent-2026-goodbye-superbonus-AHueSYBD', date: '2026' },

  // Italy PropTech
  { category: 'Italy PropTech', label: 'OnlineMarketplaces — Casavo restructures €12M raise', date: 'Dec 2025' },
  { category: 'Italy PropTech', label: 'OnlineMarketplaces — Casavo abandons iBuying', date: '2024' },
  { category: 'Italy PropTech', label: 'OnlineMarketplaces — Casavo 30% layoffs', date: '2023' },

  // Legal (ODCEC)
  { category: 'Italian legal', label: 'ODCEC Codice Deontologico Art 5, 8-9, 18 (Independence, Conflict, Incompatibility)', date: '2021-2023 updates' },
  { category: 'Italian legal', label: 'Homepal × Intesa Sanpaolo × BPER B2B2C partnership', date: '2023' },

  // UK market
  { category: 'UK RE', label: 'HMRC Monthly Property Transactions', date: 'Jan 2026' },
  { category: 'UK RE', label: 'UK Finance BTL Lending Q4 2025', date: 'Q4 2025' },
  { category: 'UK RE', label: 'Hamptons Lettings Index Q1 2026', date: 'Q1 2026' },
  { category: 'UK RE', label: 'Knight Frank UK Residential Research', date: '2025' },
  { category: 'UK RE', label: 'HM Treasury Autumn Budget 2024', date: 'Oct 2024' },
  { category: 'UK RE', label: 'Parliament.uk Renters Rights Bill tracker', date: 'Apr 2026' },

  // Mexico market
  { category: 'Mexico RE', label: 'GlobalPropertyGuide Mexico price history', url: 'https://www.globalpropertyguide.com/latin-america/mexico/price-history', date: 'Q4 2025' },
  { category: 'Mexico RE', label: 'Mordor Intelligence — MX Commercial RE Report', date: '2025' },
  { category: 'Mexico RE', label: 'PwC Tax Summaries — Mexico Individual Income', url: 'https://taxsummaries.pwc.com/mexico/individual/taxes-on-personal-income', date: '2025' },
  { category: 'Mexico RE', label: 'FXStreet — Peso 2026 Forecast', date: 'Dec 2025' },
  { category: 'Mexico RE', label: 'OnlineMarketplaces — La Haus MX layoffs', date: 'Nov 2022' },

  // UAE market
  { category: 'UAE RE', label: 'Dubai Land Department — 2025 Record AED 917B', date: 'Jan 2026' },
  { category: 'UAE RE', label: 'Bayut Dubai Sales H1 2025', date: 'H1 2025' },
  { category: 'UAE RE', label: 'Knight Frank Dubai Q3 2025', date: 'Nov 2025' },
  { category: 'UAE RE', label: 'TechCrunch — Huspy $59M Series B', url: 'https://techcrunch.com/2025/07/07/uae-proptech-huspy-raises-59m-to-scale-in-europe/', date: 'Jul 2025' },
  { category: 'UAE RE', label: 'FTA Free Zone CT Guide', date: '2024' },

  // FX
  { category: 'FX', label: 'Exchange-Rates.org — EUR/USD 2026', url: 'https://www.exchange-rates.org/exchange-rate-history/eur-usd-2026', date: '13 Apr 2026' },
  { category: 'FX', label: 'Bank of England / ECB reference rates', date: 'Apr 2026' },

  // Operational benchmarks
  { category: 'Ops benchmarks', label: 'Glassdoor / PayScale / TalentUp Italy salary data', date: 'Nov 2025' },
  { category: 'Ops benchmarks', label: 'Cooper Fitch UAE 2025 Salary Guide', date: '2025' },
  { category: 'Ops benchmarks', label: 'Hays UK Salary Guide 2025', date: '2025' },
]

export const DELIVERABLE_META = {
  title: 'International Market Entry Strategy',
  subtitle: 'Q4-2026 Fifth Market Recommendation',
  deliveryDate: '16 April 2026',
  fxBase: 'EUR/USD = 1.1686 (13 April 2026)',
  preparedFor: 'Live Pitch to Leadership',
  preparedBy: 'Strategy Case Team',
}

export const METHODOLOGY_NOTE = {
  primary: [
    'The documents you provided (business case brief, teaser, operational Excel, client distribution, exchange→settlement)',
    'Government / statistical bodies (Agenzia Entrate OMI, ISTAT, Bank of Italy, World Bank, Eurostat, DLD, HMRC)',
  ],
  secondary: [
    'Real estate market research (GlobalPropertyGuide, Nomisma, CBRE, JLL, Knight Frank, Savills, Hamptons, Bayut)',
    'PropTech industry (Crunchbase, TechCrunch, Sifted.eu, Wamda, OnlineMarketplaces)',
    'Salary/cost benchmarks (Glassdoor, PayScale, Cooper Fitch, Hays)',
  ],
  limitations: [
    'Zero commercialisti interviewed — the commercialista channel is structurally reasoned from ODCEC deontological framework + Homepal precedent, not validated through primary research',
    'Zero ex-Casavo hires interviewed — availability inferred from public layoff data',
    'No primary interviews with your team — burn rate and bandwidth inferred from public filings',
    'BBVA Spark InvestEU backing claim is not verified against the primary 4-Aug-2025 press release — reframed to optionality',
    'LTV assumes 85% annual subscription retention — industry practice, to be validated against your internal data',
  ],
}
