import { useTabs } from "./hooks/useTabs.js";

export function TabsTrigger({ value, disabled = false, children }) {
  const { value: activeValue, setValue } = useTabs();

  const isActive = activeValue === value;

  const triggerId = `rui-tab-${value}`;
  const panelId = `rui-tabpanel-${value}`;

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
      className={`rui-tabs__trigger ${isActive ? "is-active" : ""}`}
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
