import { useTabs } from "./hooks/useTabs.js";

export function TabsPanel({ value, children }) {
  const { value: activeValue } = useTabs();

  const isActive = activeValue === value;

  const triggerId = `tab-${value}`;
  const panelId = `tabpanel-${value}`;

  return (
    <div
      id={panelId}
      role="tabpanel"
      aria-labelledby={triggerId}
      hidden={!isActive}
      tabIndex={0}
      className={`tabs__panel ${isActive ? "is-active" : ""}`}
    >
      {children}
    </div>
  );
}
