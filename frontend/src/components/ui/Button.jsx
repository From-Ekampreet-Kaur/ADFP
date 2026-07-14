export const Button = ({
  children,
  type = 'button',
  variant = 'primary',
  icon,
  className = '',
  ...props
}) => (
  <button type={type} className={`cf-btn cf-btn-${variant} ${className}`.trim()} {...props}>
    {icon && <i className={`bi ${icon}`} aria-hidden="true" />}
    <span>{children}</span>
  </button>
)
