import { detectOverflow } from "../utils/detectOverflow.js";
import { createMiddlewareResult } from "../engine/createMiddlewareResult.js";

export function flip({ padding = 8 } = {}) {
  return function flipMiddleware(state) {
    const overflow = detectOverflow({
      x: state.x,
      y: state.y,
      overlayRect: state.overlayRect,
      padding,
    });

    let placement = state.placement;

    switch (placement) {
      case "left":
        if (overflow.left) placement = "right";
        break;

      case "right":
        if (overflow.right) placement = "left";
        break;

      case "top":
        if (overflow.top) placement = "bottom";
        break;

      case "bottom":
        if (overflow.bottom) placement = "top";
        break;
    }

    return createMiddlewareResult(
      {
        ...state,
        placement,
      },
      {
        recalculate: placement !== state.placement,
      },
    );
  };
}
