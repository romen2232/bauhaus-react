import type { CarouselRecipe } from "./types.ts";

/** Playful carousel: square slides, round outline arrows and an index + progress pager. */
export function carouselPlayfulRecipe(): CarouselRecipe {
  return {
    root: { box: { layout: "column", gap: 4 }, focusRing: false },
    viewport: { box: { overflowHidden: true }, focusRing: false },
    track: { box: {}, focusRing: false },
    slide: { box: {}, focusRing: false },
    controls: { box: { layout: "row", align: "center", gap: 4 }, focusRing: false },
    pager: { box: { layout: "row", grow: true, align: "center", gap: 4 }, focusRing: false },
  };
}
