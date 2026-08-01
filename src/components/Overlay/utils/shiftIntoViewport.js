export function shiftIntoViewport({ x, y, overlayRect, padding = 8 }) {
  const viewportLeft = window.scrollX;
  const viewportTop = window.scrollY;

  const viewportRight = viewportLeft + window.innerWidth;

  const viewportBottom = viewportTop + window.innerHeight;

  return {
    x: Math.max(
      viewportLeft + padding,
      Math.min(x, viewportRight - overlayRect.width - padding),
    ),

    y: Math.max(
      viewportTop + padding,
      Math.min(y, viewportBottom - overlayRect.height - padding),
    ),
  };
}
