export const ToastViewport = ({ toasts = [], onClose }) => (
  <div className="cf-toast-viewport" aria-live="polite" aria-atomic="true">
    {toasts.map((toast) => (
      <div key={toast.id} className={`cf-toast cf-toast-${toast.variant || 'info'}`} role="status">
        <div className="cf-toast-content">
          <i className={`bi ${toast.variant === 'success' ? 'bi-check-circle-fill' : toast.variant === 'danger' ? 'bi-exclamation-triangle-fill' : 'bi-info-circle-fill'}`} aria-hidden="true" />
          <span>{toast.message}</span>
        </div>
        <button type="button" className="cf-toast-close" onClick={() => onClose?.(toast.id)} aria-label="Dismiss notification">
          <i className="bi bi-x-lg" aria-hidden="true" />
        </button>
      </div>
    ))}
  </div>
)
