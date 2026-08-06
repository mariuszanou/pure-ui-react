import { offset, flip, shift, arrow, hide } from "./middleware";

export const tooltipPreset = [
  offset(8),

  flip(),

  shift({
    padding: 8,
  }),

  arrow({
    padding: 12,
  }),

  hide({
    padding: 8,
  }),
];
