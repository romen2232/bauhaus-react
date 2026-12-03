import type { AudioPlayerSoftRecipe } from "./types.ts";

/** Soft audio player: a charcoal panel, a round paper play button, and the elapsed time as a big numeral. */
export function audioPlayerSoftRecipe(): AudioPlayerSoftRecipe {
  return {
    root: { box: { radius: "soft", bg: "charcoal", p: 6, fg: "paper" }, focusRing: false },
    play: {
      box: { layout: "inlineCenter", size: 14, shrink0: true, radius: "full", bg: "paper", fg: "ink", text: "base" },
      hover: { darken: "paper" },
      motion: "colors",
      focusRing: true,
    },
    scrubber: { box: { w: "full" }, focusRing: false },
    track: { box: { position: "relative", h: 6, w: "full" }, focusRing: false },
    trackLine: { box: { bg: "muted", radius: "full", h: 1 }, focusRing: false },
    thumb: { box: { size: 4, radius: "full", bg: "paper" }, focusRing: false },
    time: { box: { layout: "row", align: "baseline", gap: 3, font: "display" }, focusRing: false },
    bigTime: { box: { text: "6xl", weight: "light", leading: "none", tabular: true }, focusRing: false },
    smallTime: { box: { text: "sm", tabular: true, fg: "muted" }, focusRing: false },
  };
}
