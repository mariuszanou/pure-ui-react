import { createMiddlewareResult } from "../engine/createMiddlewareResult.js";

export function offset(distance = 8) {
  return function offsetMiddleware(state) {
    let { x, y, placement } = state;

    switch (placement) {
      case "top":
        y -= distance;
        break;

      case "bottom":
        y += distance;
        break;

      case "left":
        x -= distance;
        break;

      case "right":
        x += distance;
        break;
    }

    return createMiddlewareResult({
      ...state,
      x,
      y,
    });
  };
}
