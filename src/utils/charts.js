export const industryDistribution = (deals) =>
  Object.values(
    deals.reduce((acc, deal) => {
      acc[deal.industry] ||= { name: deal.industry, value: 0 }
      acc[deal.industry].value += 1
      return acc
    }, {}),
  )

export const riskDistribution = (deals) =>
  Object.values(
    deals.reduce((acc, deal) => {
      acc[deal.risk] ||= { name: deal.risk, value: 0 }
      acc[deal.risk].value += 1
      return acc
    }, {}),
  )

export const riskVsRoi = (deals) =>
  deals.slice(0, 34).map((deal) => ({
    company: deal.company,
    risk: deal.risk === 'Low' ? 1 : deal.risk === 'Medium' ? 2 : 3,
    roi: deal.roi,
    investment: deal.minInvestment,
  }))
