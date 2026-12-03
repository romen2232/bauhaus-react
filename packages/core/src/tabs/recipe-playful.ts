import type { TabsRecipe } from "./types.ts";

/** Playful tabs: ink-outlined pills; the selected tab fills ink. */
export function tabsPlayfulRecipe(): TabsRecipe {
  return {
    root: { box: { layout: "column", gap: 4 }, focusRing: false },
    list: { box: { layout: "row", wrap: true, gap: 2 }, focusRing: false },
    tab: {
      box: { px: 5, py: 2, radius: "full", border: { width: 2, color: "ink" }, font: "display", text: "sm", weight: "bold", uppercase: true, tracking: "wide", fg: "ink" },
      on: { selected: { bg: "ink", fg: "paper" }, disabled: { opacity: 50 } },
      focusRing: false,
    },
    panel: { box: { font: "body" }, focusRing: false },
  };
}
