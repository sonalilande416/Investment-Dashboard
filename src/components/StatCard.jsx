export function StatCard({ icon: Icon, label, value, delta }) {
  return (
    <article className="stat-card">
      <div className="stat-icon">{Icon ? <Icon size={18} /> : null}</div>
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
        {delta ? <small>{delta}</small> : null}
      </div>
    </article>
  )
}
