/**
 * Detects viewport overflow.
 *
 * x/y here are viewport-relative (same space as getBoundingClientRect),
 * so the boundaries must be too — no scrollX/scrollY added.
 */
export function detectOverflow({ x, y, overlayRect, padding = 8 }) {
  const left = padding;

  const top = padding;

  const right = window.innerWidth - padding;

  const bottom = window.innerHeight - padding;

  return {
    left: x < left,

    right: x + overlayRect.width > right,

    top: y < top,

    bottom: y + overlayRect.height > bottom,
  };
}
