import React from 'react';
import { type ModalDialogProps } from './type/common';

export const ModalDialog: React.FC<ModalDialogProps> = ({
  isOpen,
  title,
  children,
  actions,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-window"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div className="modal-header">
          <h3 id="modal-title">{title}</h3>
        </div>
        <div className="modal-body">{children}</div>
        <div className="modal-actions">
          {actions.map((action, idx) => (
            <button
              key={idx}
              type="button"
              className={`btn btn-${action.variant ?? 'primary'}`}
              onClick={action.onClick}
            >
              {action.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};