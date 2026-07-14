export const Loader = ({ label = 'Loading', fullPage = false }) => (
  <div className={fullPage ? 'cf-loader cf-loader-page' : 'cf-loader'} role="status" aria-live="polite">
    <span className="spinner-border spinner-border-sm" aria-hidden="true" />
    <span>{label}</span>
  </div>
)
