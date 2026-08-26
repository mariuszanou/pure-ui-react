import { useEffect } from "react";

export function useDropdownKeyboard({ enabled, menuRef, triggerRef, close }) {
  useEffect(() => {
    if (!enabled) {
      return;
    }

    const menu = menuRef.current;

    if (!menu) {
      return;
    }

    function getItems() {
      return Array.from(
        menu.querySelectorAll('[role="menuitem"]:not(:disabled)'),
      );
    }

    function focusItem(index) {
      const items = getItems();

      if (!items.length) {
        return;
      }

      const normalized = (index + items.length) % items.length;

      items[normalized].focus();
    }

    function handleKeyDown(event) {
      const items = getItems();

      if (!items.length) {
        return;
      }

      const currentIndex = items.indexOf(document.activeElement);

      switch (event.key) {
        case "ArrowDown":
          event.preventDefault();

          focusItem(currentIndex === -1 ? 0 : currentIndex + 1);
          break;

        case "ArrowUp":
          event.preventDefault();

          focusItem(currentIndex === -1 ? items.length - 1 : currentIndex - 1);
          break;

        case "Home":
          event.preventDefault();
          focusItem(0);
          break;

        case "End":
          event.preventDefault();
          focusItem(items.length - 1);
          break;

        case "Escape":
          event.preventDefault();

          close();

          triggerRef.current?.focus();
          break;

        case "Tab":
          // Don't trap focus — just close the menu and let Tab move
          // on normally, per the WAI-ARIA Menu Button pattern.
          close();
          break;

        case "Enter":
        case " ":
        case "Spacebar":
          // Let the native button activate itself.
          return;
      }
    }

    menu.addEventListener("keydown", handleKeyDown);

    return () => {
      menu.removeEventListener("keydown", handleKeyDown);
    };
  }, [enabled, menuRef, triggerRef, close]);
}
