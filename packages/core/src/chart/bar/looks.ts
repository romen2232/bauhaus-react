import { radius } from "@bauhaus/tokens";

/** Per-look bar chart shape: gridlines and bar corner radius (px). */
export const BAR_LOOK = {
  playful: { gridlines: false, barRadius: 0 },
  soft: { gridlines: false, barRadius: radius.softSm },
  swiss: { gridlines: true, barRadius: 0 },
} as const;
