const riskScore = {
  Low: { Low: 30, Medium: 20, High: 8 },
  Medium: { Low: 18, Medium: 30, High: 18 },
  High: { Low: 10, Medium: 20, High: 30 },
}

export const scoreDeal = (deal, profile) => {
  const riskMatch = riskScore[profile.riskPreference]?.[deal.risk] ?? 12
  const industryMatch = profile.industries.includes(deal.industry) ? 28 : 8
  const budgetMatch = profile.budget >= deal.minInvestment ? 22 : Math.max(4, 22 - (deal.minInvestment - profile.budget) / 20000)
  const roiMatch = Math.min(20, deal.roi / 2)

  return Math.round(Math.min(100, riskMatch + industryMatch + budgetMatch + roiMatch))
}

export const rankDeals = (deals, profile) =>
  deals
    .map((deal) => ({ ...deal, matchScore: scoreDeal(deal, profile) }))
    .sort((a, b) => b.matchScore - a.matchScore)
