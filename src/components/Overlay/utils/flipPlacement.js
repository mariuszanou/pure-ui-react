export function flipPlacement(placement, overflow) {
  switch (placement) {
    case "left":
      return overflow.left ? "right" : placement;

    case "right":
      return overflow.right ? "left" : placement;

    case "top":
      return overflow.top ? "bottom" : placement;

    case "bottom":
      return overflow.bottom ? "top" : placement;

    default:
      return placement;
  }
}
