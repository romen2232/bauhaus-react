import type { TabsRecipe } from "./types.ts";

/** Swiss tabs: an ink underline is the selected state's non-colour cue. */
export function tabsSwissRecipe(): TabsRecipe {
  return {
    root: { box: { layout: "column", gap: 4 }, focusRing: false },
    list: { box: { layout: "row", gap: 6, border: { width: 1, color: "rule" }, borderSide: "bottom" }, focusRing: false },
    tab: {
      box: {
        pb: 2,
        border: { width: 1, color: "transparent" },
        borderSide: "bottom",
        font: "grotesk",
        text: "sm",
        weight: "normal",
        uppercase: true,
        tracking: "label",
        fg: "mutedText",
      },
      hover: { fg: "ink" },
      motion: "colors",
      on: { selected: { border: { width: 1, color: "ink" }, fg: "ink" }, disabled: { opacity: 50 } },
      focusRing: false,
    },
    panel: { box: { font: "grotesk", text: "sm" }, focusRing: false },
  };
}
