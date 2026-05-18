export function getFocusableElements(container) {
  if (!container) return [];

  const selectors = [
    "a[href]",
    "button:not([disabled])",
    "textarea:not([disabled])",
    "input:not([disabled])",
    "select:not([disabled])",
    '[tabindex]:not([tabindex="-1"])',
  ];

  return [...container.querySelectorAll(selectors.join(","))].filter(
    (el) => !el.hasAttribute("disabled"),
  );
}
