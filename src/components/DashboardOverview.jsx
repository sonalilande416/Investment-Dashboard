import { Activity, BadgeIndianRupee, BriefcaseBusiness, ShieldCheck } from 'lucide-react'
import { Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Scatter, ScatterChart, Tooltip, XAxis, YAxis, CartesianGrid } from 'recharts'
import { industryDistribution, riskVsRoi } from '../utils/charts'
import { compactCurrency, percent } from '../utils/formatters'
import { StatCard } from './StatCard'

const colors = ['#2f80ed', '#16a34a', '#f59e0b', '#ef4444', '#7c3aed', '#0891b2', '#db2777', '#64748b']

export function DashboardOverview({ deals, investmentGrowth }) {
  const activeDeals = deals.filter((deal) => deal.raised < deal.target)
  const totalInvestments = deals.reduce((sum, deal) => sum + deal.raised, 0)
  const avgRoi = deals.length ? deals.reduce((sum, deal) => sum + deal.roi, 0) / deals.length : 0
  const mediumRisk = deals.filter((deal) => deal.risk === 'Medium').length

  return (
    <section className="section-grid">
      <div className="stats-grid">
        <StatCard icon={BadgeIndianRupee} label="Total Investments" value={compactCurrency(totalInvestments)} delta="+18.4% QoQ" />
        <StatCard icon={BriefcaseBusiness} label="Active Deals" value={activeDeals.length} delta={`${deals.length} listed`} />
        <StatCard icon={Activity} label="ROI Overview" value={percent(avgRoi)} delta="Projected median" />
        <StatCard icon={ShieldCheck} label="Risk Distribution" value={`${mediumRisk} medium`} delta="Balanced portfolio" />
      </div>

      <div className="chart-grid">
        <article className="panel chart-panel wide investment-growth-card">
          <header>
            <h2>Investment Growth</h2>
            <span>Invested vs returns</span>
          </header>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={investmentGrowth}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="invested" stroke="#2f80ed" strokeWidth={3} dot={false} />
              <Line type="monotone" dataKey="returns" stroke="#16a34a" strokeWidth={3} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </article>

        <article className="panel chart-panel">
          <header>
            <h2>Industry Mix</h2>
            <span>Deal count</span>
          </header>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={industryDistribution(deals)} dataKey="value" nameKey="name" innerRadius={58} outerRadius={92} paddingAngle={3}>
                {industryDistribution(deals).map((entry, index) => (
                  <Cell key={entry.name} fill={colors[index % colors.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </article>

        <article className="panel chart-panel">
          <header>
            <h2>Risk vs ROI</h2>
            <span>1 low, 3 high</span>
          </header>
          <ResponsiveContainer width="100%" height={260}>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="risk" type="number" domain={[0, 4]} />
              <YAxis dataKey="roi" />
              <Tooltip cursor={{ strokeDasharray: '3 3' }} />
              <Scatter data={riskVsRoi(deals)} fill="#7c3aed" />
            </ScatterChart>
          </ResponsiveContainer>
        </article>
      </div>
    </section>
  )
}
