import { deals } from '../data/mockData'

const wait = () => new Promise((resolve) => window.setTimeout(resolve, 300 + Math.random() * 500))

const sorters = {
  roi: (a, b) => b.roi - a.roi,
  investment: (a, b) => a.minInvestment - b.minInvestment,
  raised: (a, b) => b.raised - a.raised,
  risk: (a, b) => ['Low', 'Medium', 'High'].indexOf(a.risk) - ['Low', 'Medium', 'High'].indexOf(b.risk),
}

export async function fetchDeals({ search = '', industry = 'All', risk = 'All', roi = 0, investment = 500000, sort = 'roi', page = 1, pageSize = 10 }) {
  await wait()

  const query = search.trim().toLowerCase()
  const filtered = deals
    .filter((deal) => !query || `${deal.company} ${deal.industry} ${deal.location}`.toLowerCase().includes(query))
    .filter((deal) => industry === 'All' || deal.industry === industry)
    .filter((deal) => risk === 'All' || deal.risk === risk)
    .filter((deal) => deal.roi >= Number(roi))
    .filter((deal) => deal.minInvestment <= Number(investment))
    .sort(sorters[sort] ?? sorters.roi)

  const start = (page - 1) * pageSize

  return {
    items: filtered.slice(start, start + pageSize),
    total: filtered.length,
    page,
    pageSize,
  }
}

export async function fetchDealById(id) {
  await wait()
  const deal = deals.find((item) => item.id === id)
  if (!deal) {
    throw new Error('Deal not found')
  }
  return deal
}

export async function fetchAllDeals() {
  await wait()
  return deals
}
