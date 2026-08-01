export function calculateCoordinates({
  triggerRect,
  overlayRect,
  placement,
  offset,
}) {
  let x = 0;
  let y = 0;

  switch (placement) {
    case "bottom":
      x = triggerRect.left + (triggerRect.width - overlayRect.width) / 2;

      y = triggerRect.bottom + offset;

      break;

    case "left":
      x = triggerRect.left - overlayRect.width - offset;

      y = triggerRect.top + (triggerRect.height - overlayRect.height) / 2;

      break;

    case "right":
      x = triggerRect.right + offset;

      y = triggerRect.top + (triggerRect.height - overlayRect.height) / 2;

      break;

    case "top":
    default:
      x = triggerRect.left + (triggerRect.width - overlayRect.width) / 2;

      y = triggerRect.top - overlayRect.height - offset;
  }

  return { x, y };
}
