import { useCallback, useLayoutEffect, useRef, useState } from "react";

import { runOverlayEngine } from "../engine/runOverlayEngine.js";

export function usePosition({
  isOpen,
  triggerRef,
  overlayRef,
  placement = "top",
  middleware = [],
}) {
  const rafId = useRef(null);

  const [position, setPosition] = useState({
    x: 0,
    y: 0,

    placement,

    hidden: false,

    arrow: {
      x: null,
      y: null,
    },
  });

  const updatePosition = useCallback(() => {
    const trigger = triggerRef.current;
    const overlay = overlayRef.current;

    if (!trigger || !overlay) {
      return;
    }

    const triggerRect = trigger.getBoundingClientRect();

    const overlayRect = overlay.getBoundingClientRect();

    const state = runOverlayEngine({
      triggerRect,
      overlayRect,
      placement,
      middleware,
    });

    setPosition({
      x: state.x + window.scrollX,

      y: state.y + window.scrollY,

      placement: state.placement,

      hidden: state.hidden,

      arrow: state.arrow,
    });
  }, [placement, middleware, triggerRef, overlayRef]);

  const scheduleUpdate = useCallback(() => {
    cancelAnimationFrame(rafId.current);

    rafId.current = requestAnimationFrame(updatePosition);
  }, [updatePosition]);

  useLayoutEffect(() => {
    if (!isOpen) {
      return;
    }

    // Compute synchronously on open so the very first paint lands in
    // the right place. rAF-scheduled updates (below) are for resize/
    // scroll, where a frame of lag is fine — the initial open is not.
    updatePosition();

    window.addEventListener("resize", scheduleUpdate);

    window.addEventListener("scroll", scheduleUpdate, true);

    const trigger = triggerRef.current;
    const overlay = overlayRef.current;

    const observer = new ResizeObserver(scheduleUpdate);

    if (trigger) observer.observe(trigger);

    if (overlay) observer.observe(overlay);

    return () => {
      window.removeEventListener("resize", scheduleUpdate);

      window.removeEventListener("scroll", scheduleUpdate, true);

      observer.disconnect();

      cancelAnimationFrame(rafId.current);
    };
  }, [isOpen, scheduleUpdate, updatePosition, triggerRef, overlayRef]);

  return position;
}
