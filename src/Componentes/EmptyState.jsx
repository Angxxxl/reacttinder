import "./EmptyState.css"

export default function EmptyState({ icon, title, description, action }) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">{icon}</div>
      <h2 className="empty-state-title">{title}</h2>
      <p className="empty-state-text">{description}</p>
      {action && <div className="empty-state-action">{action}</div>}
    </div>
  )
}
