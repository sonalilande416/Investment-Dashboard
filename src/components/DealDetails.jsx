import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useState } from 'react'
import { useSelector } from 'react-redux'
import { compactCurrency, currency, percent } from '../utils/formatters'

const tabs = ['Overview', 'Financials', 'Risk']

export default function DealDetails() {
  const { selected, selectedStatus } = useSelector((state) => state.deals)
  const [tab, setTab] = useState('Overview')

  if (selectedStatus === 'loading') {
    return <section className="panel details empty-state">Loading deal details...</section>
  }

  if (!selected) {
    return <section className="panel details empty-state">Select a deal to inspect company metrics, projections, and risk analysis.</section>
  }

  return (
    <section className="panel details">
      <header className="section-header">
        <div>
          <h2>{selected.company}</h2>
          <span>{selected.location} / {selected.stage} / Founded {selected.founded}</span>
        </div>
        <strong>{percent(selected.roi)} projected ROI</strong>
      </header>

      <div className="tabs">
        {tabs.map((item) => (
          <button type="button" className={tab === item ? 'active' : ''} onClick={() => setTab(item)} key={item}>
            {item}
          </button>
        ))}
      </div>

      {tab === 'Overview' && (
        <div className="detail-grid">
          <p>{selected.summary}</p>
          <dl>
            <div><dt>Target</dt><dd>{compactCurrency(selected.target)}</dd></div>
            <div><dt>Raised</dt><dd>{compactCurrency(selected.raised)}</dd></div>
            <div><dt>Investors</dt><dd>{selected.investors}</dd></div>
            <div><dt>Close Date</dt><dd>{selected.closeDate}</dd></div>
          </dl>
        </div>
      )}

      {tab === 'Financials' && (
        <div className="detail-grid">
          <dl>
            <div><dt>Valuation</dt><dd>{currency(selected.valuation)}</dd></div>
            <div><dt>Revenue Growth</dt><dd>{percent(selected.revenueGrowth)}</dd></div>
            <div><dt>Gross Margin</dt><dd>{percent(selected.grossMargin)}</dd></div>
            <div><dt>Burn Multiple</dt><dd>{selected.burnMultiple}x</dd></div>
          </dl>
          <ResponsiveContainer width="100%" height={230}>
            <LineChart data={selected.projections}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="quarter" />
              <YAxis />
              <Tooltip />
              <Line dataKey="roi" stroke="#2f80ed" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {tab === 'Risk' && (
        <div className="detail-grid">
          <ul className="risk-list">
            {selected.riskFactors.map((factor) => (
              <li key={factor}>{factor}</li>
            ))}
          </ul>
          <ResponsiveContainer width="100%" height={230}>
            <BarChart data={selected.projections}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="quarter" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="revenue" fill="#16a34a" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  )
}
