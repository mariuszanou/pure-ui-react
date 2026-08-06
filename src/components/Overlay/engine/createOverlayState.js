/**
 * Creates the initial overlay runtime state.
 */
export function createOverlayState({
  triggerRect,
  overlayRect,
  placement,
  coordinates,
}) {
  return {
    // Current position
    x: coordinates.x,
    y: coordinates.y,

    // Active placement
    placement,

    // Geometry
    triggerRect,
    overlayRect,

    // Visibility state
    hidden: false,

    visibility: {
      triggerVisible: true,
      overlayVisible: true,
      hidden: false,
    },

    // Arrow coordinates
    arrow: {
      x: null,
      y: null,
    },
  };
}
