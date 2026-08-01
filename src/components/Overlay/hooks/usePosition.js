import { useCallback, useLayoutEffect, useRef, useState } from "react";

import { calculateCoordinates } from "../utils/calculateCoordinates.js";
import { detectOverflow } from "../utils/detectOverflow.js";
import { flipPlacement } from "../utils/flipPlacement.js";
import { shiftIntoViewport } from "../utils/shiftIntoViewport.js";

export function usePosition({
  isOpen,
  triggerRef,
  overlayRef,
  placement = "top",
  offset = 8,
}) {
  const rafId = useRef(null);

  const [position, setPosition] = useState({
    x: 0,
    y: 0,
    placement,
  });

  const updatePosition = useCallback(() => {
    const trigger = triggerRef.current;
    const overlay = overlayRef.current;

    if (!trigger || !overlay) return;

    const triggerRect = trigger.getBoundingClientRect();
    const overlayRect = overlay.getBoundingClientRect();

    // First calculation using the requested placement
    const initial = calculateCoordinates({
      triggerRect,
      overlayRect,
      placement,
      offset,
    });

    // Check whether it overflows
    const overflow = detectOverflow({
      x: initial.x + window.scrollX,
      y: initial.y + window.scrollY,
      overlayRect,
    });

    // Resolve placement (flip if needed)
    const resolvedPlacement = flipPlacement(placement, overflow);

    // Recalculate using the resolved placement
    const calculated = calculateCoordinates({
      triggerRect,
      overlayRect,
      placement: resolvedPlacement,
      offset,
    });

    // Shift into viewport if still overflowing
    const shifted = shiftIntoViewport({
      x: calculated.x + window.scrollX,
      y: calculated.y + window.scrollY,
      overlayRect,
    });

    setPosition({
      x: shifted.x,
      y: shifted.y,
      placement: resolvedPlacement,
    });
  }, [placement, offset, triggerRef, overlayRef]);

  const scheduleUpdate = useCallback(() => {
    cancelAnimationFrame(rafId.current);

    rafId.current = requestAnimationFrame(() => {
      updatePosition();
    });
  }, [updatePosition]);

  useLayoutEffect(() => {
    if (!isOpen) return;

    scheduleUpdate();

    window.addEventListener("scroll", scheduleUpdate, true);

    window.addEventListener("resize", scheduleUpdate);

    const resizeObserver = new ResizeObserver(scheduleUpdate);

    const trigger = triggerRef.current;
    const overlay = overlayRef.current;

    if (trigger) {
      resizeObserver.observe(trigger);
    }

    if (overlay) {
      resizeObserver.observe(overlay);
    }

    return () => {
      window.removeEventListener("scroll", scheduleUpdate, true);

      window.removeEventListener("resize", scheduleUpdate);

      resizeObserver.disconnect();

      cancelAnimationFrame(rafId.current);
    };
  }, [isOpen, scheduleUpdate, triggerRef, overlayRef]);

  return position;
}
