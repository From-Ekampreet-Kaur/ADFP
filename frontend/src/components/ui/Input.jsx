export const Input = ({ label, id, error, className = '', ...props }) => (
  <div className={`cf-field ${className}`.trim()}>
    {label && <label className="form-label" htmlFor={id}>{label}</label>}
    <input id={id} className={`form-control cf-control ${error ? 'is-invalid' : ''}`} {...props} />
    {error && <div className="invalid-feedback">{error}</div>}
  </div>
)
