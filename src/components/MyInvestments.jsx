import { BookmarkCheck } from 'lucide-react'
import { useSelector } from 'react-redux'
import { compactCurrency, percent } from '../utils/formatters'

export function MyInvestments() {
  const deals = useSelector((state) => state.dashboard.deals)
  const interests = useSelector((state) => state.interests.ids)
  const saved = deals.filter((deal) => interests.includes(deal.id))

  return (
    <section className="panel investments">
      <header className="section-header">
        <div>
          <h2>My Investments</h2>
          <span>Saved opportunities and tracked interests</span>
        </div>
        <BookmarkCheck size={20} />
      </header>
      {saved.length ? (
        <div className="mini-list">
          {saved.slice(0, 6).map((deal) => (
            <article key={deal.id}>
              <strong>{deal.company}</strong>
              <span>{compactCurrency(deal.minInvestment)} / {percent(deal.roi)} ROI</span>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state">Star deals in the explorer to build your interest list.</div>
      )}
    </section>
  )
}
