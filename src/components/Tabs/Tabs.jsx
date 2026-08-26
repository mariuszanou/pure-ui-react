import { useCallback, useMemo, useState } from "react";

import { TabsContext } from "./TabsContext.jsx";

import { TabsList } from "./TabsList.jsx";
import { TabsTrigger } from "./TabsTrigger.jsx";
import { TabsPanel } from "./TabsPanel.jsx";

export function Tabs({
  defaultValue,
  value: controlledValue,
  onValueChange,
  orientation = "horizontal",
  activationMode = "automatic",
  children,
}) {
  const [internalValue, setInternalValue] = useState(defaultValue);

  const isControlled = controlledValue !== undefined;

  const value = isControlled ? controlledValue : internalValue;

  const setValue = useCallback(
    (nextValue) => {
      if (!isControlled) {
        setInternalValue(nextValue);
      }

      onValueChange?.(nextValue);
    },
    [isControlled, onValueChange],
  );

  const contextValue = useMemo(
    () => ({
      value,
      setValue,
      orientation,
      activationMode,
    }),
    [value, setValue, orientation, activationMode],
  );

  return (
    <TabsContext.Provider value={contextValue}>
      <div className={`tabs tabs--${orientation}`}>{children}</div>
    </TabsContext.Provider>
  );
}

Tabs.List = TabsList;
Tabs.Trigger = TabsTrigger;
Tabs.Panel = TabsPanel;
