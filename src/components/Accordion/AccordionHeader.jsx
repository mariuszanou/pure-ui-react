import { useAccordion } from "./AccordionContext.jsx";
import { useAccordionItem } from "./AccordionItemContext.jsx";

export function AccordionHeader({ children }) {
  const { toggleItem } = useAccordion();

  const { value, isOpen, disabled } = useAccordionItem();

  return (
    <h3 className="accordion__header">
      <button
        type="button"
        className="accordion__trigger"
        disabled={disabled}
        onClick={() => toggleItem(value)}
        aria-expanded={isOpen}
        aria-controls={`accordion-panel-${value}`}
        id={`accordion-header-${value}`}
      >
        <span>{children}</span>

        <span
          className={`accordion__icon ${isOpen ? "is-open" : ""}`}
          aria-hidden="true"
        ></span>
      </button>
    </h3>
  );
}
