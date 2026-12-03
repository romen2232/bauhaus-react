import type { RibbonAngle } from "./types.ts";

/** How many times a ribbon repeats its text across its band. */
export const RIBBON_REPEAT = 8;
export const ribbonText = (text: string): string => Array.from({ length: RIBBON_REPEAT }, () => text).join(" — ");
export const RIBBON_DEG: Record<RibbonAngle, number> = { [-12]: -12, [-6]: -6, 6: 6, 12: 12 };

/** The ring the stamp's text follows, in a 100×100 box. */
export const STAMP_PATH = "M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0";
export const stampText = (text: string): string => `${text} · `;
/** Web `size-32`. */
export const STAMP_SIZE = 128;

/** Web `-skew-x-12` and `translate-2` (8 px). */
export const SKEW_DEG = -12;
export const SKEW_SHADOW_OFFSET = 8;
