import type { AudioPlayerRecipe } from "./types.ts";

/** Swiss audio player: a round outlined play button, a hairline track and a square ink thumb. */
export function audioPlayerSwissRecipe(): AudioPlayerRecipe {
  return {
    root: { box: { layout: "row", align: "center", gap: 4, fg: "ink" }, focusRing: false },
    play: {
      box: { layout: "inlineCenter", size: 11, shrink0: true, radius: "full", border: { width: 1, color: "ink" }, text: "sm", fg: "ink" },
      hover: { bg: "ink", fg: "paperWhite" },
      motion: "colors",
      focusRing: true,
    },
    scrubber: { box: { grow: true }, focusRing: false },
    track: { box: { position: "relative", h: 6, w: "full" }, focusRing: false },
    trackLine: { box: { bg: "ink", h: 0.25 }, focusRing: false },
    thumb: { box: { size: 3, bg: "ink" }, focusRing: false },
    time: { box: { font: "grotesk", text: "sm", tabular: true }, focusRing: false },
  };
}
