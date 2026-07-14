export const ProgressBar = ({ label, value = 0 }) => (
  <div className="cf-progress-block">
    <div className="cf-progress-label">
      <span>{label}</span>
      <strong>{value}%</strong>
    </div>
    <div className="progress cf-progress" role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin="0" aria-valuemax="100">
      <div className="progress-bar" style={{ width: `${value}%` }} />
    </div>
  </div>
)
