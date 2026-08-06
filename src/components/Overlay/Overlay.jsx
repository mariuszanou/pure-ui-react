import { useRef } from "react";

import { OverlayContext } from "./OverlayContext.jsx";

import { Portal } from "./Portal.jsx";

import { usePosition } from "./hooks/usePosition.js";

export function Overlay({
  isOpen,
  triggerRef,

  placement = "top",

  middleware = [],

  children,

  arrow = true,
}) {
  const overlayRef = useRef(null);

  const position = usePosition({
    isOpen,
    triggerRef,
    overlayRef,
    placement,
    middleware,
  });

  if (!isOpen || position.hidden) {
    return null;
  }

  return (
    <OverlayContext.Provider
      value={{
        triggerRef,
        overlayRef,
        placement: position.placement,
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

            "--rui-overlay-arrow-x":
              position.arrow.x != null ? `${position.arrow.x}px` : undefined,

            "--rui-overlay-arrow-y":
              position.arrow.y != null ? `${position.arrow.y}px` : undefined,
          }}
        >
          {children}

          {arrow && <span className="rui-overlay__arrow" aria-hidden="true" />}
        </div>
      </Portal>
    </OverlayContext.Provider>
  );
}
