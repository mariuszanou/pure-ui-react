import { useEffect } from "react";
import { trapFocus } from "../../core/trapFocus.js";

export function useModal({ isOpen, onClose, ref }) {
  useEffect(() => {
    if (!isOpen) return;

    document.body.classList.add("modal-open");

    return () => {
      document.body.classList.remove("modal-open");
    };
  }, [isOpen]);
}
