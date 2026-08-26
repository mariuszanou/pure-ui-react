import { useTabs } from "./hooks/useTabs.js";

export function TabsTrigger({ value, disabled = false, children }) {
  const { value: activeValue, setValue } = useTabs();

  const isActive = activeValue === value;

  const triggerId = `tab-${value}`;
  const panelId = `tabpanel-${value}`;

  return (
    <button
      id={triggerId}
      type="button"
      role="tab"
      disabled={disabled}
      data-value={value}
      aria-selected={isActive}
      aria-controls={panelId}
      tabIndex={isActive ? 0 : -1}
      className={`tabs__trigger ${isActive ? "is-active" : ""}`}
      onClick={() => {
        if (!disabled) {
          setValue(value);
        }
      }}
    >
      {children}
    </button>
  );
}
