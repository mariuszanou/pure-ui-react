import { useEffect, useRef } from "react";
import { trapFocus } from "../../core/trapFocus.js";

export function useModal({ isOpen, onClose, ref }) {
  const scrollYRef = useRef(0);

  // Scroll lock. Capture the scroll position before locking body via
  // position: fixed, and restore it on close — otherwise the page
  // visually snaps to the top the moment the modal opens, and stays
  // there after it closes.
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    scrollYRef.current = window.scrollY;

    document.body.style.top = `-${scrollYRef.current}px`;
    document.body.classList.add("modal-open");

    return () => {
      document.body.classList.remove("modal-open");
      document.body.style.top = "";
      window.scrollTo(0, scrollYRef.current);
    };
  }, [isOpen]);

  // Focus trap. trapFocus() already handles moving focus into the
  // dialog on open, cycling Tab/Shift+Tab between its focusable
  // descendants, pulling focus back in if it ever escapes, and — via
  // its returned cleanup — restoring focus to whatever was focused
  // beforehand. Just call it and hand its cleanup straight back.
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const dialog = ref.current;

    if (!dialog) {
      return;
    }

    return trapFocus(dialog);
  }, [isOpen, ref]);

  // Escape to close — trapFocus only handles Tab, so this stays separate.
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);
}
