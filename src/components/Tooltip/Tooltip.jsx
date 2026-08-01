import { useId, useRef, useState, cloneElement } from "react";

import { Overlay } from "../Overlay/Overlay.jsx";
import { TooltipContent } from "./TooltipContent.jsx";

export function Tooltip({ children, content, placement = "top", offset = 8 }) {
  const [isOpen, setIsOpen] = useState(false);

  const triggerRef = useRef(null);

  const tooltipId = useId();

  const openTimer = useRef();
  const closeTimer = useRef();

  const trigger = cloneElement(children, {
    ref: triggerRef,
    "aria-describedby": isOpen ? tooltipId : undefined,

    onMouseEnter: (event) => {
      children.props.onMouseEnter?.(event);
      setIsOpen(true);
    },

    onMouseLeave: (event) => {
      children.props.onMouseLeave?.(event);
      setIsOpen(false);
    },

    onFocus: (event) => {
      children.props.onFocus?.(event);
      setIsOpen(true);
    },

    onBlur: (event) => {
      children.props.onBlur?.(event);
      setIsOpen(false);
    },
  });

  function open() {
    clearTimeout(closeTimer.current);

    openTimer.current = setTimeout(() => {
      setIsOpen(true);
    }, delay);
  }

  function close() {
    clearTimeout(openTimer.current);

    closeTimer.current = setTimeout(() => {
      setIsOpen(false);
    }, closeDelay);
  }

  return (
    <>
      {trigger}

      <Overlay
        isOpen={isOpen}
        triggerRef={triggerRef}
        placement={placement}
        offset={offset}
      >
        <TooltipContent id={tooltipId}>{content}</TooltipContent>
      </Overlay>
    </>
  );
}
