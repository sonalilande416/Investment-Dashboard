const industries = [
  'Fintech',
  'Healthtech',
  'Climate',
  'SaaS',
  'Logistics',
  'Edtech',
  'Consumer',
  'Deeptech',
]

const riskLevels = ['Low', 'Medium', 'High']

const companyNames = [
  'AstraPay',
  'GreenGrid',
  'MediLoop',
  'VaultIQ',
  'CargoNest',
  'SkillForge',
  'UrbanBasket',
  'QuantumLeaf',
  'NovaCredit',
  'TerraPulse',
  'CareAxis',
  'StackMint',
]

const businessModels = {
  Fintech: 'embedded credit and payment workflows for underserved business operators',
  Healthtech: 'clinic network software with patient financing and care coordination',
  Climate: 'energy efficiency projects backed by measurable carbon and cost savings',
  SaaS: 'workflow automation for mid-market finance and operations teams',
  Logistics: 'regional fulfillment infrastructure with route optimization and vendor financing',
  Edtech: 'career learning programs tied to employer demand and placement outcomes',
  Consumer: 'omnichannel consumer brand expanding through repeat-purchase cohorts',
  Deeptech: 'applied AI and hardware systems for enterprise productivity use cases',
}

const customerSegments = {
  Fintech: 'SMB merchants',
  Healthtech: 'urban clinics',
  Climate: 'commercial buildings',
  SaaS: 'mid-market teams',
  Logistics: 'D2C operators',
  Edtech: 'working professionals',
  Consumer: 'premium households',
  Deeptech: 'enterprise labs',
}

const fundingPlans = [
  'sales hiring and city expansion',
  'product roadmap and compliance readiness',
  'working capital for signed customer demand',
  'distribution partnerships and onboarding',
  'automation, analytics, and customer success',
]

export const deals = Array.from({ length: 84 }, (_, index) => {
  const industry = industries[index % industries.length]
  const risk = riskLevels[(index + Math.floor(index / 5)) % riskLevels.length]
  const roi = 9 + ((index * 7) % 27) + (risk === 'High' ? 4 : risk === 'Medium' ? 2 : 0)
  const minInvestment = 25000 + ((index * 13000) % 275000)
  const raised = 350000 + ((index * 185000) % 4200000)
  const target = raised + 600000 + ((index * 95000) % 3600000)
  const founded = 2017 + (index % 8)
  const id = `deal-${String(index + 1).padStart(3, '0')}`

  return {
    id,
    company: `${companyNames[index % companyNames.length]} ${index + 1}`,
    tagline: `${industry} platform serving ${customerSegments[industry].toLowerCase()}`,
    thesis: `Builds ${businessModels[industry]}.`,
    customers: customerSegments[industry],
    useOfFunds: fundingPlans[index % fundingPlans.length],
    industry,
    risk,
    roi,
    minInvestment,
    raised,
    target,
    valuation: target * (3 + (index % 5)),
    investors: 18 + ((index * 11) % 210),
    founded,
    location: ['Bengaluru', 'Mumbai', 'Delhi NCR', 'Hyderabad', 'Pune', 'Chennai'][index % 6],
    stage: ['Seed', 'Series A', 'Series B', 'Growth'][index % 4],
    conversionRate: 12 + ((index * 3) % 48),
    revenueGrowth: 18 + ((index * 5) % 72),
    burnMultiple: Number((1.1 + ((index * 13) % 30) / 10).toFixed(1)),
    grossMargin: 38 + ((index * 4) % 45),
    closeDate: `2026-${String((index % 12) + 1).padStart(2, '0')}-${String((index % 24) + 5).padStart(2, '0')}`,
    summary:
      'Revenue-backed expansion plan with audited traction metrics, defined use of funds, and quarterly reporting.',
    projections: [
      { quarter: 'Q1', roi: Math.max(5, roi - 8), revenue: 1.2 + index * 0.04 },
      { quarter: 'Q2', roi: Math.max(6, roi - 4), revenue: 1.6 + index * 0.05 },
      { quarter: 'Q3', roi: roi + 1, revenue: 2.1 + index * 0.06 },
      { quarter: 'Q4', roi: roi + 4, revenue: 2.8 + index * 0.07 },
    ],
    riskFactors: [
      `${risk} execution exposure`,
      `${industry} market competition`,
      index % 2 === 0 ? 'Customer concentration' : 'Working capital timing',
    ],
  }
})

export const investors = Array.from({ length: 18 }, (_, index) => ({
  id: `investor-${String(index + 1).padStart(2, '0')}`,
  name: [
    'Anaya Rao',
    'Kabir Mehta',
    'Isha Singh',
    'Rohan Shah',
    'Neel Kapoor',
    'Mira Iyer',
    'Dev Malhotra',
    'Tara Menon',
    'Aarav Gupta',
  ][index % 9],
  preferredIndustries: [industries[index % industries.length], industries[(index + 3) % industries.length]],
  riskPreference: riskLevels[index % riskLevels.length],
  budget: 100000 + ((index * 75000) % 900000),
  invested: 450000 + ((index * 115000) % 2200000),
}))

export const investmentGrowth = [
  { month: 'Jan', invested: 1.2, returns: 0.18 },
  { month: 'Feb', invested: 1.55, returns: 0.24 },
  { month: 'Mar', invested: 1.9, returns: 0.31 },
  { month: 'Apr', invested: 2.35, returns: 0.42 },
  { month: 'May', invested: 2.8, returns: 0.57 },
  { month: 'Jun', invested: 3.4, returns: 0.73 },
  { month: 'Jul', invested: 3.95, returns: 0.91 },
]

export const corporateTrend = [
  { month: 'Jan', funding: 2.4, leads: 42, conversion: 18 },
  { month: 'Feb', funding: 2.9, leads: 58, conversion: 21 },
  { month: 'Mar', funding: 3.5, leads: 64, conversion: 24 },
  { month: 'Apr', funding: 4.2, leads: 71, conversion: 28 },
  { month: 'May', funding: 4.8, leads: 88, conversion: 31 },
  { month: 'Jun', funding: 5.6, leads: 96, conversion: 35 },
]
