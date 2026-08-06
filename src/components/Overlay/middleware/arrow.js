import { clamp } from "../utils/clamp.js";
import { createMiddlewareResult } from "../engine/createMiddlewareResult.js";

export function arrow({ padding = 12 } = {}) {
  return function arrowMiddleware(state) {
    const arrow = {
      x: null,
      y: null,
    };

    switch (state.placement) {
      case "top":
      case "bottom":
        arrow.x =
          state.triggerRect.left + state.triggerRect.width / 2 - state.x;

        arrow.x = clamp(arrow.x, padding, state.overlayRect.width - padding);

        break;

      case "left":
      case "right":
        arrow.y =
          state.triggerRect.top + state.triggerRect.height / 2 - state.y;

        arrow.y = clamp(arrow.y, padding, state.overlayRect.height - padding);

        break;
    }

    return createMiddlewareResult({
      ...state,
      arrow,
    });
  };
}
