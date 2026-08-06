import { useEffect, useRef, useCallback } from "react";

import { useDropdown } from "./hooks/useDropdown.js";

export function DropdownItem({ children, onSelect, disabled = false }) {
  const { close } = useDropdown();

  function handleClick() {
    if (disabled) {
      return;
    }

    onSelect?.();

    close();
  }

  return (
    <button
      type="button"
      role="menuitem"
      tabIndex={-1}
      className="rui-dropdown__item"
      disabled={disabled}
      onClick={handleClick}
    >
      {children}
    </button>
  );
}
