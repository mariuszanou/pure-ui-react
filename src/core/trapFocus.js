import { getFocusableElements } from "./getFocusableElements.js";

export function trapFocus(container) {
  if (!container) return;

  const previousActiveElement = document.activeElement;

  let firstFocusable = null;
  let lastFocusable = null;

  const focusableElements = getFocusableElements(container);

  /* -------- Fallback -------- */

  if (!focusableElements.length) {
    container.setAttribute("tabindex", "-1");
    container.focus();

    firstFocusable = container;
    lastFocusable = container;
  } else {
    firstFocusable = focusableElements[0];
    lastFocusable = focusableElements[focusableElements.length - 1];

    firstFocusable.focus();
  }

  /* -------- Trap -------- */

  function handleTrapKeydown(e) {
    if (e.key !== "Tab") return;

    if (e.shiftKey) {
      if (document.activeElement === firstFocusable) {
        e.preventDefault();
        lastFocusable.focus();
      }
    } else {
      if (document.activeElement === lastFocusable) {
        e.preventDefault();
        firstFocusable.focus();
      }
    }
  }

  /* -------- Focus safety -------- */

  function handleFocusIn(e) {
    if (!container.contains(e.target)) {
      firstFocusable.focus();
    }
  }

  document.addEventListener("keydown", handleTrapKeydown, true);

  document.addEventListener("focusin", handleFocusIn, true);

  /* -------- Cleanup -------- */

  return () => {
    document.removeEventListener("keydown", handleTrapKeydown, true);

    document.removeEventListener("focusin", handleFocusIn, true);

    /* Restore focus */

    if (
      previousActiveElement &&
      typeof previousActiveElement.focus === "function"
    ) {
      previousActiveElement.focus();
    }
  };
}
