import { Building2, TrendingUp, UsersRound } from 'lucide-react'
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { compactCurrency, percent } from '../utils/formatters'
import { StatCard } from './StatCard'

export default function CorporateDashboard({ trend, investors }) {
  const funding = trend.reduce((sum, item) => sum + item.funding, 0) * 10000000
  const conversion = trend.length ? trend.at(-1).conversion : 0

  return (
    <section className="section-grid">
      <div className="stats-grid corporate-stats">
        <StatCard icon={Building2} label="Funding Raised" value={compactCurrency(funding)} delta="+32% pipeline" />
        <StatCard icon={UsersRound} label="Investor Count" value={investors.length} delta="Verified leads" />
        <StatCard icon={TrendingUp} label="Conversion Rate" value={percent(conversion)} delta="Demo to term sheet" />
      </div>
      <div className="chart-grid">
        <article className="panel chart-panel wide">
          <header>
            <h2>Funding Trend</h2>
            <span>Corporate analytics</span>
          </header>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={trend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="funding" fill="#2f80ed" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </article>
        <article className="panel chart-panel">
          <header>
            <h2>Lead Conversion</h2>
            <span>Monthly trend</span>
          </header>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={trend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="conversion" stroke="#16a34a" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </article>
      </div>
    </section>
  )
}
