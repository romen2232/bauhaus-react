/** Slices beyond this limit are grouped into "Other". */
export const DONUT_MAX_SLICES = { playful: 6, soft: 6, swiss: 3 } as const;

/** Legend swatch shape per look: a circle in Playful and Soft, a square in Swiss. */
export const DONUT_SWATCH_SHAPE = { playful: "circle", soft: "circle", swiss: "square" } as const;
