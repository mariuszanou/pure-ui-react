import { useRef, useState } from "react";

import { Overlay } from "../Overlay/Overlay.jsx";

import { tooltipPreset } from "../Overlay/overlayPresets.js";

export function Tooltip({ children, content, placement = "top" }) {
  const triggerRef = useRef(null);

  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <span
        ref={triggerRef}
        className="rui-tooltip-trigger"
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
        onFocus={() => setIsOpen(true)}
        onBlur={() => setIsOpen(false)}
      >
        {children}
      </span>

      <Overlay
        isOpen={isOpen}
        triggerRef={triggerRef}
        placement={placement}
        middleware={tooltipPreset}
      >
        <div role="tooltip" className="rui-tooltip">
          {content}
        </div>
      </Overlay>
    </>
  );
}
