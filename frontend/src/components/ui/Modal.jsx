import { Button } from './Button'

export const Modal = ({ title, isOpen, onClose, children, footer }) => {
  if (!isOpen) {
    return null
  }

  return (
    <div className="cf-modal-backdrop" role="presentation">
      <div className="cf-modal" role="dialog" aria-modal="true" aria-labelledby="cf-modal-title">
        <div className="cf-modal-header">
          <h2 id="cf-modal-title">{title}</h2>
          <button className="cf-icon-button" type="button" onClick={onClose} aria-label="Close modal">
            <i className="bi bi-x-lg" aria-hidden="true" />
          </button>
        </div>
        <div className="cf-modal-body">{children}</div>
        <div className="cf-modal-footer">
          {footer || <Button variant="secondary" onClick={onClose}>Close</Button>}
        </div>
      </div>
    </div>
  )
}
