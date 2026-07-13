import { ArrowDownUp, ChevronLeft, ChevronRight, Search, SlidersHorizontal, Star } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { loadDealDetails, loadDeals, setFilter } from '../store/dealsSlice'
import { toggleInterest } from '../store/interestsSlice'
import { compactCurrency, currency, percent } from '../utils/formatters'
import { useDebounce } from '../hooks/useDebounce'

const industries = ['All', 'Fintech', 'Healthtech', 'Climate', 'SaaS', 'Logistics', 'Edtech', 'Consumer', 'Deeptech']
const risks = ['All', 'Low', 'Medium', 'High']

export function DealExplorer({ onSelect }) {
  const dispatch = useDispatch()
  const { filters, items, total, status } = useSelector((state) => state.deals)
  const interests = useSelector((state) => state.interests.ids)
  const [search, setSearch] = useState(filters.search)
  const debouncedSearch = useDebounce(search)
  const pageCount = Math.max(1, Math.ceil(total / filters.pageSize))

  useEffect(() => {
    dispatch(setFilter({ search: debouncedSearch }))
  }, [debouncedSearch, dispatch])

  useEffect(() => {
    dispatch(loadDeals(filters))
  }, [dispatch, filters])

  const rangeLabel = useMemo(() => currency(filters.investment), [filters.investment])

  const selectDeal = (id) => {
    dispatch(loadDealDetails(id))
    onSelect?.()
  }

  return (
    <section className="panel explorer">
      <header className="section-header">
        <div>
          <h2>Deal Explorer</h2>
          <span>{total} opportunities after filters</span>
        </div>
        <span className={`status-pill ${status}`}>{status}</span>
      </header>

      <div className="filters">
        <label className="search-field">
          <Search size={16} />
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search company, city, industry" />
        </label>
        <label>
          <SlidersHorizontal size={16} />
          <select value={filters.industry} onChange={(event) => dispatch(setFilter({ industry: event.target.value }))}>
            {industries.map((industry) => (
              <option key={industry}>{industry}</option>
            ))}
          </select>
        </label>
        <label>
          Risk
          <select value={filters.risk} onChange={(event) => dispatch(setFilter({ risk: event.target.value }))}>
            {risks.map((risk) => (
              <option key={risk}>{risk}</option>
            ))}
          </select>
        </label>
        <label>
          Min ROI {percent(filters.roi)}
          <input type="range" min="0" max="35" value={filters.roi} onChange={(event) => dispatch(setFilter({ roi: event.target.value }))} />
        </label>
        <label>
          Budget {rangeLabel}
          <input
            type="range"
            min="50000"
            max="500000"
            step="25000"
            value={filters.investment}
            onChange={(event) => dispatch(setFilter({ investment: event.target.value }))}
          />
        </label>
        <label>
          <ArrowDownUp size={16} />
          <select value={filters.sort} onChange={(event) => dispatch(setFilter({ sort: event.target.value }))}>
            <option value="roi">ROI high first</option>
            <option value="investment">Investment low first</option>
            <option value="raised">Funding raised</option>
            <option value="risk">Risk low first</option>
          </select>
        </label>
      </div>

      <div className="deal-list">
        {items.map((deal) => (
          <article className="deal-row" key={deal.id}>
            <button className="deal-main" type="button" onClick={() => selectDeal(deal.id)}>
              <div className="deal-title-line">
                <strong>{deal.company}</strong>
                <span>{deal.location} / {deal.stage}</span>
              </div>
              <span>{deal.thesis}</span>
              <small>Use of funds: {deal.useOfFunds}</small>
              <div className="deal-tags">
                <b>{deal.industry}</b>
                <b>{deal.customers}</b>
                <b>{deal.stage}</b>
                <b className={`risk ${deal.risk.toLowerCase()}`}>{deal.risk}</b>
              </div>
            </button>
            <div className="deal-metrics">
              <span><strong>{percent(deal.roi)}</strong> ROI</span>
              <span><strong>{currency(deal.minInvestment)}</strong> min</span>
              <span>{compactCurrency(deal.raised)} raised</span>
              <button type="button" className={interests.includes(deal.id) ? 'star active' : 'star'} onClick={() => dispatch(toggleInterest(deal.id))} title="Toggle interest">
                <Star size={18} fill="currentColor" />
              </button>
            </div>
          </article>
        ))}
        {items.length === 0 && <div className="empty-state">No deals match this filter set.</div>}
      </div>

      <footer className="pagination">
        <button type="button" disabled={filters.page === 1} onClick={() => dispatch(setFilter({ page: filters.page - 1 }))}>
          <ChevronLeft size={16} /> Prev
        </button>
        <span>
          Page {filters.page} of {pageCount}
        </span>
        <button type="button" disabled={filters.page >= pageCount} onClick={() => dispatch(setFilter({ page: filters.page + 1 }))}>
          Next <ChevronRight size={16} />
        </button>
      </footer>
    </section>
  )
}
