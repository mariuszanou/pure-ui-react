import { createPortal } from "react-dom";

export function Portal({ children, container = document.body }) {
  return createPortal(children, container);
}
