import { useContext } from "react";

import { DropdownContext } from "../DropdownContext.jsx";

export function useDropdown() {
  const context = useContext(DropdownContext);

  if (!context) {
    throw new Error("Dropdown components must be used inside <Dropdown>.");
  }

  return context;
}
