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
    <div className="dropdown">
      <button
        ref={triggerRef}
        type="button"
        className="dropdown__toggle dropdown__trigger"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={toggle}
        onKeyDown={handleKeyDown}
      >
        {children}
        <svg
          className="chevron"
          viewBox="0 0 12 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M2 4l4 4 4-4" />
        </svg>
      </button>
    </div>
  );
}
