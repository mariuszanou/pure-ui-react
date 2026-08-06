/**
 * Detects viewport overflow.
 */
export function detectOverflow({ x, y, overlayRect, padding = 8 }) {
  const left = window.scrollX + padding;

  const top = window.scrollY + padding;

  const right = window.scrollX + window.innerWidth - padding;

  const bottom = window.scrollY + window.innerHeight - padding;

  return {
    left: x < left,

    right: x + overlayRect.width > right,

    top: y < top,

    bottom: y + overlayRect.height > bottom,
  };
}
