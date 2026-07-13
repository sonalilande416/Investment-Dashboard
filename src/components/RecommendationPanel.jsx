import { Target } from 'lucide-react'
import { useMemo } from 'react'
import { useSelector } from 'react-redux'
import { rankDeals } from '../utils/recommendations'
import { compactCurrency, currency, percent } from '../utils/formatters'

export function RecommendationPanel() {
  const { deals, profile } = useSelector((state) => state.dashboard)
  const recommendations = useMemo(() => (profile ? rankDeals(deals, profile).slice(0, 5) : []), [deals, profile])

  return (
    <section className="panel recommendations">
      <header className="section-header">
        <div>
          <h2>Recommended Deals</h2>
          <span>Matched by risk, industry, budget, and return profile</span>
        </div>
        <Target size={20} />
      </header>
      <div className="recommendation-list">
        {recommendations.map((deal) => (
          <article key={deal.id}>
            <div className="score-ring">{deal.matchScore}</div>
            <div className="recommendation-copy">
              <strong>{deal.company}</strong>
              <span>{deal.thesis}</span>
              <small>{deal.location} / {deal.customers} / {deal.useOfFunds}</small>
            </div>
            <div className="recommendation-metrics">
              <b>{percent(deal.roi)} ROI</b>
              <span>{currency(deal.minInvestment)} min</span>
              <span>{compactCurrency(deal.raised)} raised</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
