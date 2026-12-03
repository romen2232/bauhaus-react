import type { AudioPlayerRecipe } from "./types.ts";

/** Playful audio player: a round ink play button and a yellow square thumb on an ink line. */
export function audioPlayerPlayfulRecipe(): AudioPlayerRecipe {
  return {
    root: { box: { layout: "row", align: "center", gap: 4, fg: "ink" }, focusRing: false },
    play: { box: { layout: "inlineCenter", size: 11, shrink0: true, radius: "full", bg: "ink", fg: "paper", text: "sm" }, lift: true, focusRing: true },
    scrubber: { box: { grow: true }, focusRing: false },
    track: { box: { position: "relative", h: 6, w: "full" }, focusRing: false },
    // Native only: web draws the line with `before:` utilities.
    trackLine: { box: { bg: "ink", h: 0.5 }, focusRing: false },
    thumb: { box: { size: 4, radius: "none", border: { width: 2, color: "ink" }, bg: "yellow" }, focusRing: false },
    time: { box: { font: "mono", text: "xs", tabular: true }, focusRing: false },
  };
}
