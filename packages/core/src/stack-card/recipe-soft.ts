import { SOFT_TONE_TEXT_ON } from "@bauhaus/tokens";
import type { SoftTone } from "@bauhaus/tokens";
import type { Recipe } from "../recipe/types.ts";

const TONE_BG = { red: "red", yellow: "yellow", blue: "blue", neutral: "charcoal" } as const satisfies Record<SoftTone, string>;

/** Soft list card: sand row with a tone spine along its left edge. */
export function stackCardSoftRecipe(o: { tone: SoftTone }): Recipe<"root" | "spine" | "body" | "action"> {
  return {
    root: { box: { layout: "row", align: "stretch", overflowHidden: true, radius: "soft", bg: "sand", fg: "ink" }, focusRing: false },
    spine: { box: { w: 2, shrink0: true, bg: TONE_BG[o.tone], fg: SOFT_TONE_TEXT_ON[o.tone], hidden: true }, focusRing: false },
    body: { box: { grow: true, self: "center", p: 4, font: "body" }, focusRing: false },
    action: { box: { shrink0: true, self: "center", pr: 4 }, focusRing: false },
  };
}
