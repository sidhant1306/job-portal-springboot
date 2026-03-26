import React, { useEffect } from 'react'

export function ConfirmModal({
  open,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  danger = false,
  confirmDisabled = false,
  onConfirm,
  onClose,
}) {
  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="modalOverlay"
      role="dialog"
      aria-modal="true"
      aria-label={title || 'Confirmation dialog'}
      onMouseDown={(e) => {
        // Close only when clicking the overlay itself.
        if (e.target === e.currentTarget) onClose?.()
      }}
    >
      <div className={`modal ${danger ? 'modal--danger' : ''}`}>
        {title ? <h3 className="modalTitle">{title}</h3> : null}
        {description ? <p className="modalDescription">{description}</p> : null}

        <div className="modalActions">
          <button className="btn btn--ghost" type="button" onClick={onClose}>
            {cancelLabel}
          </button>
          <button
            className={`btn ${danger ? 'btn--danger' : 'btn--primary'}`}
            type="button"
            onClick={onConfirm}
            disabled={confirmDisabled}
          >
            {confirmDisabled ? 'Working...' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}

