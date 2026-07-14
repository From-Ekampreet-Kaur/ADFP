export const Select = ({ label, id, options = [], error, className = '', ...props }) => (
  <div className={`cf-field ${className}`.trim()}>
    {label && <label className="form-label" htmlFor={id}>{label}</label>}
    <select id={id} className={`form-select cf-control ${error ? 'is-invalid' : ''}`} {...props}>
      {options.map((option) => (
        <option key={option.value} value={option.value}>{option.label}</option>
      ))}
    </select>
    {error && <div className="invalid-feedback">{error}</div>}
  </div>
)
