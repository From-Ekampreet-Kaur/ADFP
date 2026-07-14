export const Timeline = ({ items = [] }) => (
  <div className="cf-timeline">
    {items.map((item, index) => (
      <div className={`cf-timeline-item ${item.status || ''}`} key={item.label}>
        <span className="cf-timeline-marker">{index + 1}</span>
        <div>
          <strong>{item.label}</strong>
          {item.description && <p>{item.description}</p>}
        </div>
      </div>
    ))}
  </div>
)
