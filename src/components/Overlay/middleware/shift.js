// import { clamp } from "../utils/clamp.js";
// import { createMiddlewareResult } from "../engine/createMiddlewareResult.js";

// export function shift({ padding = 8 } = {}) {
//   return function shiftMiddleware(state) {
//     const viewportLeft = window.scrollX + padding;

//     const viewportTop = window.scrollY + padding;

//     const viewportRight = window.scrollX + window.innerWidth - padding;

//     const viewportBottom = window.scrollY + window.innerHeight - padding;

//     const x = clamp(
//       state.x,
//       viewportLeft,
//       viewportRight - state.overlayRect.width,
//     );

//     const y = clamp(
//       state.y,
//       viewportTop,
//       viewportBottom - state.overlayRect.height,
//     );

//     return createMiddlewareResult({
//       ...state,
//       x,
//       y,
//     });
//   };
// }

import { clamp } from "../utils/clamp.js";
import { createMiddlewareResult } from "../engine/createMiddlewareResult.js";

export function shift({ padding = 8 } = {}) {
  return function shiftMiddleware(state) {
    const viewportLeft = padding;

    const viewportTop = padding;

    const viewportRight = window.innerWidth - padding;

    const viewportBottom = window.innerHeight - padding;

    const x = clamp(
      state.x,
      viewportLeft,
      viewportRight - state.overlayRect.width,
    );

    const y = clamp(
      state.y,
      viewportTop,
      viewportBottom - state.overlayRect.height,
    );

    return createMiddlewareResult({
      ...state,
      x,
      y,
    });
  };
}
