import { calculateCoordinates } from "../utils/calculateCoordinates.js";
import { createOverlayState } from "./createOverlayState.js";

// Caps how many times the pipeline can restart after a placement change.
// One flip is the normal case; this just guards against a middleware
// chain that flip-flops between two placements indefinitely.
const MAX_PASSES = 2;

export function runOverlayEngine({
  triggerRect,
  overlayRect,
  placement,
  middleware = [],
}) {
  let currentPlacement = placement;
  let state;

  for (let pass = 0; pass < MAX_PASSES; pass++) {
    const coordinates = calculateCoordinates({
      triggerRect,
      overlayRect,
      placement: currentPlacement,
    });

    state = createOverlayState({
      triggerRect,
      overlayRect,
      placement: currentPlacement,
      coordinates,
    });

    let placementChanged = false;

    for (const middlewareFn of middleware) {
      const result = middlewareFn(state);

      state = result.state;

      if (result.recalculate) {
        // Placement changed (e.g. flip). Restart from scratch for the
        // new placement instead of patching in raw coordinates — that
        // way offset, shift, etc. all re-run against the new side
        // rather than being skipped.
        currentPlacement = state.placement;
        placementChanged = true;
        break;
      }

      if (result.stop) {
        return state;
      }
    }

    if (!placementChanged) {
      break;
    }
  }

  return state;
}
