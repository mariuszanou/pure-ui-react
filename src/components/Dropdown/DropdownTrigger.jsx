import { useDropdown } from "./hooks/useDropdown.js";

export function DropdownTrigger({ children }) {
  const { isOpen, open, toggle, triggerRef, setInitialFocus } = useDropdown();

  function handleKeyDown(event) {
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();

        setInitialFocus("first");

        if (!isOpen) {
          open();
        }

        break;

      case "ArrowUp":
        event.preventDefault();

        setInitialFocus("last");

        if (!isOpen) {
          open();
        }

        break;
    }
  }

  return (
    <button
      ref={triggerRef}
      type="button"
      className="rui-dropdown__trigger"
      aria-haspopup="menu"
      aria-expanded={isOpen}
      onClick={toggle}
      onKeyDown={handleKeyDown}
    >
      {children}
    </button>
  );
}
