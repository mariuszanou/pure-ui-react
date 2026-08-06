/**
 * Standard middleware return object.
 */
export function createMiddlewareResult(
  state,
  { recalculate = false, stop = false } = {},
) {
  return {
    state,
    recalculate,
    stop,
  };
}
