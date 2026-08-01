import { useState } from "react";
import { AccordionContext } from "./AccordionContext.jsx";
import { AccordionItem } from "./AccordionItem.jsx";
import { AccordionHeader } from "./AccordionHeader.jsx";
import { AccordionPanel } from "./AccordionPanel.jsx";

export function Accordion({ children, multiple = false, defaultOpen = [] }) {
  const [openItems, setOpenItems] = useState(new Set(defaultOpen));

  function toggleItem(id) {
    setOpenItems((previous) => {
      const next = new Set(previous);

      if (multiple) {
        if (next.has(id)) {
          next.delete(id);
        } else {
          next.add(id);
        }

        return next;
      }

      if (next.has(id)) {
        return new Set();
      }

      return new Set([id]);
    });
  }

  return (
    <AccordionContext.Provider
      value={{
        openItems,
        toggleItem,
        multiple,
      }}
    >
      <div className="accordion">{children}</div>
    </AccordionContext.Provider>
  );
}

Accordion.Item = AccordionItem;
Accordion.Header = AccordionHeader;
Accordion.Panel = AccordionPanel;
