import { useDropdown } from "./hooks/useDropdown.js";

export function DropdownItem({ children, onSelect, disabled = false }) {
  const { close, triggerRef } = useDropdown();

  function handleClick() {
    if (disabled) {
      return;
    }

    onSelect?.();

    close();

    triggerRef.current?.focus();
  }

  return (
    <button
      type="button"
      role="menuitem"
      tabIndex={-1}
      className="dropdown__item"
      disabled={disabled}
      onClick={handleClick}
    >
      {children}
    </button>
  );
}
