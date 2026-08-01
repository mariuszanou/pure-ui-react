import { createContext, useContext } from "react";

export const AccordionItemContext = createContext(null);

export function useAccordionItem() {
  const context = useContext(AccordionItemContext);

  if (!context) {
    throw new Error("useAccordionItem must be used within AccordionItem.");
  }

  return context;
}
