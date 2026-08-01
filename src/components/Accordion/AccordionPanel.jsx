import { useAccordionItem } from "./AccordionItemContext.jsx";

export function AccordionPanel({ children }) {
  const { value, isOpen } = useAccordionItem();

  return (
    <div
      id={`accordion-panel-${value}`}
      role="region"
      aria-labelledby={`accordion-header-${value}`}
      className={`accordion__panel ${isOpen ? "is-open" : ""}`}
      hidden={!isOpen}
    >
      <div className="accordion__content">{children}</div>
    </div>
  );
}
