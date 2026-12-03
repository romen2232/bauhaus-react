import { SOFT_TONE_TEXT_ON } from "@bauhaus/tokens";
import type { SoftTone } from "@bauhaus/tokens";
import type { Recipe } from "../recipe/types.ts";

type Slots = "root" | "tag" | "initial" | "title" | "description" | "media" | "arrow";

const TONE_BG = { red: "red", yellow: "yellow", blue: "blue", neutral: "charcoal" } as const satisfies Record<SoftTone, string>;

/** Soft project card: sand surface, a tone header block with the initial, black-and-white media. */
export function projectCardSoftRecipe(o: { tone: SoftTone }): Recipe<Slots> {
  return {
    root: {
      box: { position: "relative", layout: "column", gap: 2, minH: 96, overflowHidden: true, radius: "soft", bg: "sand", fg: "ink" },
      hover: { darken: "sand" },
      motion: "colors",
      focusRing: true,
    },
    tag: { box: { position: { absolute: { top: 4, left: 4 } } }, focusRing: false },
    initial: {
      box: { layout: "row", align: "end", h: 40, p: 6, bg: TONE_BG[o.tone], fg: SOFT_TONE_TEXT_ON[o.tone], font: "display", text: "8xl", weight: "light", leading: "none" },
      focusRing: false,
    },
    title: { box: { px: 6, pt: 4, font: "display", text: "xl", weight: "normal" }, focusRing: false },
    description: { box: { px: 6, font: "body", text: "sm" }, focusRing: false },
    media: { box: { layout: "row", grow: true, align: "center", justify: "center", px: 6, grayscale: true }, focusRing: false },
    arrow: { box: { mtAuto: true, px: 6, pb: 6, text: "2xl" }, focusRing: false },
  };
}
