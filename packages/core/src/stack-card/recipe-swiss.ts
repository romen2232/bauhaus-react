import type { Recipe } from "../recipe/types.ts";

/** Swiss list card: hairline row with a 2px ink spine; the accent spine is opt-in (at most one card per view). */
export function stackCardSwissRecipe({ accent = false }: { accent?: boolean } = {}): Recipe<"root" | "spine" | "body" | "action"> {
  return {
    root: {
      box: { position: "relative", layout: "row", align: "center", gap: 4, border: { width: 1, color: "rule" }, py: 4, pr: 4, pl: 6, fg: "ink" },
      focusRing: false,
    },
    spine: { box: { position: { absolute: { top: 0, bottom: 0, left: 0 } }, w: 0.5, bg: accent ? "accent" : "ink", hidden: true }, focusRing: false },
    body: { box: { grow: true, font: "grotesk" }, focusRing: false },
    action: { box: { shrink0: true }, focusRing: false },
  };
}
