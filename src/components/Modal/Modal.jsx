import React, { useId, useRef } from "react";
import { createPortal } from "react-dom";

import { useModal } from "./useModal.js";
import { useModalRoot } from "./ModalRoot.jsx";

export function Modal({
  isOpen,
  onClose,
  title,
  description,
  children,
  footer,
}) {
  const dialogRef = useRef(null);

  const root = useModalRoot();

  const titleId = useId();
  const descriptionId = useId();

  useModal({
    isOpen,
    onClose,
    ref: dialogRef,
  });

  if (!root) return null;

  const content = (
    <div className={`modal rui-modal ${isOpen ? "is-open" : ""}`}>
      <div className="modal__overlay rui-modal__overlay" onClick={onClose} />

      <div
        className="modal__dialog rui-modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-describedby={description ? descriptionId : undefined}
        ref={dialogRef}
      >
        <button
          className="modal__close rui-modal__close"
          aria-label="Close modal"
          onClick={onClose}
        >
          ×
        </button>

        {title && (
          <h2 id={titleId} className="modal__title rui-modal__title">
            {title}
          </h2>
        )}

        {description && (
          <p
            id={descriptionId}
            className="modal__description rui-modal__description"
          >
            {description}
          </p>
        )}

        <div className="modal__content modal__body rui-modal__content">
          {children}
        </div>

        {footer && (
          <div className="modal__footer rui-modal__footer">{footer}</div>
        )}
      </div>
    </div>
  );

  return createPortal(content, root);
}
