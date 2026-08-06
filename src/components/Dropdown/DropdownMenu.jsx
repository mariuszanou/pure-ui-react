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

    if (initialFocus === "last") {
      items[items.length - 1].focus();
    } else {
      items[0].focus();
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
      <div ref={menuRef} className="rui-dropdown__menu" role="menu">
        {children}
      </div>
    </Overlay>
  );
}
