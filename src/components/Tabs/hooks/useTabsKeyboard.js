import { useEffect } from "react";

export function useTabsKeyboard({
  enabled,
  listRef,
  orientation,
  activationMode,
  onFocusTab,
  onActivateTab,
}) {
  useEffect(() => {
    if (!enabled) {
      return;
    }

    const list = listRef.current;

    if (!list) {
      return;
    }

    function getTabs() {
      return Array.from(list.querySelectorAll('[role="tab"]:not(:disabled)'));
    }

    function focusTab(index) {
      const tabs = getTabs();

      if (!tabs.length) {
        return;
      }

      const normalized = (index + tabs.length) % tabs.length;

      const tab = tabs[normalized];

      tab.focus();

      onFocusTab?.(tab);
    }

    function handleKeyDown(event) {
      const tabs = getTabs();

      if (!tabs.length) {
        return;
      }

      const currentIndex = tabs.indexOf(document.activeElement);

      const isHorizontal = orientation === "horizontal";

      const isVertical = orientation === "vertical";

      switch (event.key) {
        case "ArrowRight":
          if (!isHorizontal) {
            return;
          }

          event.preventDefault();

          focusTab(currentIndex === -1 ? 0 : currentIndex + 1);

          break;

        case "ArrowLeft":
          if (!isHorizontal) {
            return;
          }

          event.preventDefault();

          focusTab(currentIndex === -1 ? tabs.length - 1 : currentIndex - 1);

          break;

        case "ArrowDown":
          if (!isVertical) {
            return;
          }

          event.preventDefault();

          focusTab(currentIndex === -1 ? 0 : currentIndex + 1);

          break;

        case "ArrowUp":
          if (!isVertical) {
            return;
          }

          event.preventDefault();

          focusTab(currentIndex === -1 ? tabs.length - 1 : currentIndex - 1);

          break;

        case "Home":
          event.preventDefault();
          focusTab(0);
          break;

        case "End":
          event.preventDefault();
          focusTab(tabs.length - 1);
          break;

        case "Enter":
        case " ":
        case "Spacebar":
          if (activationMode !== "manual") {
            return;
          }

          event.preventDefault();

          if (document.activeElement?.dataset.value) {
            onActivateTab?.(document.activeElement.dataset.value);
          }

          break;
      }
    }

    list.addEventListener("keydown", handleKeyDown);

    return () => {
      list.removeEventListener("keydown", handleKeyDown);
    };
  }, [
    enabled,
    listRef,
    orientation,
    activationMode,
    onFocusTab,
    onActivateTab,
  ]);
}
