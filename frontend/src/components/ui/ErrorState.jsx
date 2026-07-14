export const ErrorState = ({ title = 'Something went wrong', message }) => (
  <div className="cf-state cf-state-error" role="alert">
    <i className="bi bi-exclamation-triangle" aria-hidden="true" />
    <h3>{title}</h3>
    <p>{message || 'Please try again, or contact support if the issue continues.'}</p>
  </div>
)
