import { useMemo, useRef, useState, useCallback } from "react";

import { DropdownContext } from "./DropdownContext.jsx";

import { DropdownTrigger } from "./DropdownTrigger.jsx";
import { DropdownMenu } from "./DropdownMenu.jsx";
import { DropdownItem } from "./DropdownItem.jsx";
import { useOutsideClick } from "./hooks/useOutsideClick.js";
import { useEscapeKey } from "./hooks/useEscapeKey.js";
import { useDropdownKeyboard } from "./hooks/useDropdownKeyboard.js";

export function Dropdown({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [initialFocus, setInitialFocus] = useState("first");

  const triggerRef = useRef(null);
  const menuRef = useRef(null);

  const open = useCallback(() => {
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
  }, []);

  const toggle = useCallback(() => {
    setIsOpen((value) => !value);
  }, []);

  useOutsideClick({
    enabled: isOpen,

    refs: [triggerRef, menuRef],

    onOutsideClick: () => setIsOpen(false),
  });

  useEscapeKey({
    enabled: isOpen,
    onEscape: () => {
      close();

      triggerRef.current?.focus();
    },
  });

  useDropdownKeyboard({
    enabled: isOpen,
    menuRef,
    triggerRef,
    close,
  });

  const value = useMemo(
    () => ({
      isOpen,

      open,
      close,
      toggle,

      triggerRef,
      menuRef,

      initialFocus,
      setInitialFocus,
    }),
    [isOpen, open, close, toggle, initialFocus],
  );

  return (
    <DropdownContext.Provider value={value}>
      {children}
    </DropdownContext.Provider>
  );
}

Dropdown.Trigger = DropdownTrigger;

Dropdown.Menu = DropdownMenu;

Dropdown.Item = DropdownItem;
