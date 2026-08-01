import { useRef } from "react";

import { OverlayContext } from "./OverlayContext.jsx";
import { Portal } from "./Portal.jsx";
import { usePosition } from "./hooks/usePosition.js";

export function Overlay({
  isOpen,
  placement = "top",
  offset = 8,
  arrow = true,
  triggerRef,
  children,
}) {
  const overlayRef = useRef(null);

  const position = usePosition({
    isOpen,
    triggerRef,
    overlayRef,
    placement,
    offset,
  });

  if (!isOpen) {
    return null;
  }

  return (
    <OverlayContext.Provider
      value={{
        placement,
        triggerRef,
        overlayRef,
      }}
    >
      <Portal>
        <div
          ref={overlayRef}
          className={`rui-overlay rui-overlay--${position.placement}`}
          style={{
            position: "absolute",
            left: position.x,
            top: position.y,
            zIndex: 1000,
          }}
        >
          {children}

          {arrow && <span className="rui-overlay__arrow" aria-hidden="true" />}
        </div>
      </Portal>
    </OverlayContext.Provider>
  );
}
