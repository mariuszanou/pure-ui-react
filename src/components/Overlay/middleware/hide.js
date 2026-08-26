// import { createMiddlewareResult } from "../engine/createMiddlewareResult.js";

// export function hide({ padding = 8 } = {}) {
//   return function hideMiddleware(state) {
//     const viewportLeft = window.scrollX + padding;

//     const viewportTop = window.scrollY + padding;

//     const viewportRight = window.scrollX + window.innerWidth - padding;

//     const viewportBottom = window.scrollY + window.innerHeight - padding;

//     const triggerVisible =
//       state.triggerRect.right > viewportLeft &&
//       state.triggerRect.left < viewportRight &&
//       state.triggerRect.bottom > viewportTop &&
//       state.triggerRect.top < viewportBottom;

//     const overlayVisible =
//       state.x + state.overlayRect.width > viewportLeft &&
//       state.x < viewportRight &&
//       state.y + state.overlayRect.height > viewportTop &&
//       state.y < viewportBottom;

//     const hidden = !(triggerVisible && overlayVisible);

//     return createMiddlewareResult({
//       ...state,
//       hidden,
//       visibility: {
//         triggerVisible,
//         overlayVisible,
//         hidden,
//       },
//     });
//   };
// }

import { createMiddlewareResult } from "../engine/createMiddlewareResult.js";

export function hide({ padding = 8 } = {}) {
  return function hideMiddleware(state) {
    const viewportLeft = padding;

    const viewportTop = padding;

    const viewportRight = window.innerWidth - padding;

    const viewportBottom = window.innerHeight - padding;

    const triggerVisible =
      state.triggerRect.right > viewportLeft &&
      state.triggerRect.left < viewportRight &&
      state.triggerRect.bottom > viewportTop &&
      state.triggerRect.top < viewportBottom;

    const overlayVisible =
      state.x + state.overlayRect.width > viewportLeft &&
      state.x < viewportRight &&
      state.y + state.overlayRect.height > viewportTop &&
      state.y < viewportBottom;

    const hidden = !(triggerVisible && overlayVisible);

    return createMiddlewareResult({
      ...state,
      hidden,
      visibility: {
        triggerVisible,
        overlayVisible,
        hidden,
      },
    });
  };
}
