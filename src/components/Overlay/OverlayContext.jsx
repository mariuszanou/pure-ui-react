import { createContext, useContext } from "react";

export const OverlayContext = createContext(null);

export function useOverlay() {
  const context = useContext(OverlayContext);

  if (!context) {
    throw new Error("useOverlay must be used within an Overlay.");
  }

  return context;
}
