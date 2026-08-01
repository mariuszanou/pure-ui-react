import { createContext, useContext } from "react";

export const AccordionContext = createContext(null);

export function useAccordion() {
  const context = useContext(AccordionContext);

  if (!context) {
    throw new Error("useAccordion must be used within Accordion.");
  }

  return context;
}
