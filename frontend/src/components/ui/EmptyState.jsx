export const EmptyState = ({ title = 'Nothing here yet', message = 'Connect the backend to populate this section.', icon = 'bi-inbox' }) => (
  <div className="cf-state">
    <i className={`bi ${icon}`} aria-hidden="true" />
    <h3>{title}</h3>
    <p>{message}</p>
  </div>
)
