export const Card = ({ title, subtitle, icon, actions, children, className = '' }) => (
  <section className={`cf-card ${className}`.trim()}>
    {(title || subtitle || actions) && (
      <div className="cf-card-header">
        <div>
          {title && (
            <h2 className="cf-card-title">
              {icon && <i className={`bi ${icon}`} aria-hidden="true" />}
              {title}
            </h2>
          )}
          {subtitle && <p className="cf-card-subtitle">{subtitle}</p>}
        </div>
        {actions && <div className="cf-card-actions">{actions}</div>}
      </div>
    )}
    {children}
  </section>
)
