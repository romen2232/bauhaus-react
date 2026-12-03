import type { CarouselRecipe } from "./types.ts";

/** Soft carousel: rounded slides, charcoal round arrows and a light-weight pager. */
export function carouselSoftRecipe(): CarouselRecipe {
  return {
    root: { box: { layout: "column", gap: 4 }, focusRing: false },
    viewport: { box: { overflowHidden: true, radius: "soft" }, focusRing: false },
    track: { box: {}, focusRing: false },
    slide: { box: { overflowHidden: true, radius: "soft" }, focusRing: false },
    controls: { box: { layout: "row", align: "center", gap: 4 }, focusRing: false },
    pager: { box: { layout: "row", grow: true, align: "center", gap: 4, font: "display", weight: "light" }, focusRing: false },
  };
}
