/**
 * Calculates the base overlay coordinates before middleware.
 */
export function calculateCoordinates({ triggerRect, overlayRect, placement }) {
  let x = 0;
  let y = 0;

  switch (placement) {
    case "bottom":
      x = triggerRect.left + (triggerRect.width - overlayRect.width) / 2;

      y = triggerRect.bottom;

      break;

    case "left":
      x = triggerRect.left - overlayRect.width;

      y = triggerRect.top + (triggerRect.height - overlayRect.height) / 2;

      break;

    case "right":
      x = triggerRect.right;

      y = triggerRect.top + (triggerRect.height - overlayRect.height) / 2;

      break;

    case "top":
    default:
      x = triggerRect.left + (triggerRect.width - overlayRect.width) / 2;

      y = triggerRect.top - overlayRect.height;
  }

  return {
    x,
    y,
  };
}
