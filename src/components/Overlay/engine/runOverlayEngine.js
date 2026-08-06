import { calculateCoordinates } from "../utils/calculateCoordinates.js";
import { createOverlayState } from "./createOverlayState.js";

export function runOverlayEngine({
  triggerRect,
  overlayRect,
  placement,
  middleware = [],
}) {
  const coordinates = calculateCoordinates({
    triggerRect,
    overlayRect,
    placement,
  });

  let state = createOverlayState({
    triggerRect,
    overlayRect,
    placement,
    coordinates,
  });

  for (const middlewareFn of middleware) {
    const result = middlewareFn(state);

    state = result.state;

    if (result.recalculate) {
      const coordinates = calculateCoordinates({
        triggerRect: state.triggerRect,
        overlayRect: state.overlayRect,
        placement: state.placement,
      });

      state = {
        ...state,
        x: coordinates.x,
        y: coordinates.y,
      };
    }

    if (result.stop) {
      break;
    }
  }

  return state;
}
