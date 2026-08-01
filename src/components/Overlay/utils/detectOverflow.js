export function detectOverflow({ x, y, overlayRect, padding = 8 }) {
  const viewportLeft = window.scrollX;
  const viewportTop = window.scrollY;

  const viewportRight = viewportLeft + window.innerWidth;

  const viewportBottom = viewportTop + window.innerHeight;

  return {
    left: x < viewportLeft + padding,

    right: x + overlayRect.width > viewportRight - padding,

    top: y < viewportTop + padding,

    bottom: y + overlayRect.height > viewportBottom - padding,
  };
}
