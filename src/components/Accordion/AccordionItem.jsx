import { AccordionItemContext } from "./AccordionItemContext.jsx";
import { useAccordion } from "./AccordionContext.jsx";

export function AccordionItem({ value, children, disabled = false }) {
  const { openItems } = useAccordion();

  const isOpen = openItems.has(value);

  return (
    <AccordionItemContext.Provider
      value={{
        value,
        isOpen,
        disabled,
      }}
    >
      <div
        className={`accordion__item ${isOpen ? "is-open" : ""} ${disabled ? "is-disabled" : ""}`}
      >
        {children}
      </div>
    </AccordionItemContext.Provider>
  );
}
