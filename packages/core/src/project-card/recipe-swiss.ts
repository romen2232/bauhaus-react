import type { Recipe } from "../recipe/types.ts";

type Slots = "root" | "tag" | "initial" | "title" | "description" | "media" | "arrow";

/** Swiss project card: ruled box, a muted giant initial, colour and underline emphasis driven by the card's hover. */
export function projectCardSwissRecipe(): Recipe<Slots> {
  return {
    root: {
      box: { layout: "column", gap: 3, minH: 96, p: 6, border: { width: 1, color: "rule" }, bg: "transparent", fg: "ink" },
      group: true,
      hover: { border: "ink" },
      motion: "colors",
      focusRing: true,
    },
    tag: { box: { self: "start" }, focusRing: false },
    initial: {
      box: { font: "grotesk", weight: "normal", text: "9xl", leading: "none", fg: "mutedText", tracking: "display" },
      hoverFrom: "group",
      hover: { fg: "ink" },
      motion: "colors",
      focusRing: false,
    },
    title: {
      box: { font: "grotesk", weight: "normal", text: "xl", tracking: "display" },
      hoverFrom: "group",
      hover: { underline: { thickness: 1, offset: 4 } },
      focusRing: false,
    },
    description: { box: { font: "grotesk", text: "sm", fg: "mutedText" }, focusRing: false },
    media: { box: { layout: "row", grow: true, align: "center", justify: "center" }, focusRing: false },
    arrow: { box: { mtAuto: true, text: "2xl" }, focusRing: false },
  };
}
