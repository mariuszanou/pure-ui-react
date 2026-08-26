import { useEffect } from "react";

import { Overlay } from "../Overlay/Overlay.jsx";

import { dropdownPreset } from "../Overlay/overlayPresets.js";

import { useDropdown } from "./hooks/useDropdown.js";

export function DropdownMenu({ children }) {
  const { isOpen, menuRef, initialFocus, triggerRef, itemsRef } = useDropdown();

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const items = menuRef.current?.querySelectorAll(
      '[role="menuitem"]:not(:disabled)',
    );

    if (!items?.length) {
      return;
    }

    // preventScroll: the menu is already positioned right next to its
    // trigger, so there's nothing that needs scrolling into view — and
    // without this, focusing a portaled element can trigger a jump to
    // wherever the browser thinks "into view" means for the window.
    if (initialFocus === "last") {
      items[items.length - 1].focus({ preventScroll: true });
    } else {
      items[0].focus({ preventScroll: true });
    }
  }, [isOpen, initialFocus, menuRef]);

  return (
    <Overlay
      isOpen={isOpen}
      triggerRef={triggerRef}
      placement="bottom"
      middleware={dropdownPreset}
      arrow={false}
    >
      <div ref={menuRef} className="dropdown__menu" role="menu">
        {children}
      </div>
    </Overlay>
  );
}
