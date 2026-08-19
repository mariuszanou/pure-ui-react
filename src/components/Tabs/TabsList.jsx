import { useRef } from "react";

import { useTabs } from "./hooks/useTabs.js";
import { useTabsKeyboard } from "./hooks/useTabsKeyboard.js";

export function TabsList({ children }) {
  const listRef = useRef(null);

  const { orientation, activationMode, setValue } = useTabs();

  useTabsKeyboard({
    enabled: true,
    listRef,
    orientation,
    activationMode,

    onFocusTab: (tab) => {
      if (activationMode !== "automatic") {
        return;
      }

      const value = tab.dataset.value;

      if (value) {
        setValue(value);
      }
    },

    onActivateTab: (value) => {
      setValue(value);
    },
  });

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-orientation={orientation}
      className={`rui-tabs__list rui-tabs__list--${orientation}`}
    >
      {children}
    </div>
  );
}
