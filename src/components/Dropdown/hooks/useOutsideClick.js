import { useEffect } from "react";

export function useOutsideClick({ enabled, refs, onOutsideClick }) {
  useEffect(() => {
    if (!enabled) {
      return;
    }

    function handlePointerDown(event) {
      const clickedInside = refs.some((ref) => {
        const element = ref.current;

        return element && element.contains(event.target);
      });

      if (!clickedInside) {
        onOutsideClick();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [enabled, refs, onOutsideClick]);
}
