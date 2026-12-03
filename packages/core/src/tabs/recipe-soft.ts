import type { TabsRecipe } from "./types.ts";

/** Soft tabs: a sand segmented control; the selected tab is a charcoal pill. */
export function tabsSoftRecipe(): TabsRecipe {
  return {
    root: { box: { layout: "column", gap: 4 }, focusRing: false },
    list: { box: { layout: "inlineFlex", self: "start", radius: "full", bg: "sand", p: 1 }, focusRing: false },
    tab: {
      box: { px: 5, py: 2, radius: "full", font: "display", text: "sm", weight: "normal", fg: "ink" },
      // Tonal step on press (web: hover), only for unselected tabs: the selected fill wins on native.
      hover: { darken: "sand" },
      on: { selected: { bg: "charcoal", fg: "paper" }, disabled: { opacity: 50 } },
      focusRing: false,
    },
    panel: { box: { font: "body" }, focusRing: false },
  };
}
