import { cloneElement, useId, useRef, useState } from "react";

import { Overlay } from "../Overlay/Overlay.jsx";

import { tooltipPreset } from "../Overlay/overlayPresets.js";

import { TooltipContent } from "./TooltipContent.jsx";

export function Tooltip({ children, content, placement = "top" }) {
  const triggerRef = useRef(null);

  const [isOpen, setIsOpen] = useState(false);

  const tooltipId = useId();

  function hide() {
    setIsOpen(false);
  }

  function handleKeyDown(event) {
    if (event.key === "Escape") {
      hide();
    }
  }

  // The trigger's own child (not the wrapping span) needs the
  // aria-describedby, since that's the element that actually receives
  // focus — screen readers read the description off the focused node.
  const describedChild = cloneElement(children, {
    "aria-describedby": children.props["aria-describedby"]
      ? `${children.props["aria-describedby"]} ${tooltipId}`
      : tooltipId,
  });

  return (
    <>
      <span
        ref={triggerRef}
        className="rui-tooltip-trigger"
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={hide}
        onFocus={() => setIsOpen(true)}
        onBlur={hide}
        onKeyDown={handleKeyDown}
      >
        {describedChild}
      </span>

      <Overlay
        isOpen={isOpen}
        triggerRef={triggerRef}
        placement={placement}
        middleware={tooltipPreset}
      >
        <TooltipContent id={tooltipId}>{content}</TooltipContent>
      </Overlay>
    </>
  );
}
