import { SOFT_TONE_TEXT_ON } from "@bauhaus/tokens";
import type { SoftTone } from "@bauhaus/tokens";
import type { Recipe } from "../recipe/types.ts";

const TONE_BG = { red: "red", yellow: "yellow", blue: "blue", neutral: "charcoal" } as const satisfies Record<SoftTone, string>;

/** Soft tag: tonal pill, no border. */
export function tagSoftRecipe(o: { tone: SoftTone }): Recipe<"root"> {
  return {
    root: {
      box: {
        self: "start",
        px: 3,
        py: 1,
        radius: "full",
        bg: TONE_BG[o.tone],
        fg: SOFT_TONE_TEXT_ON[o.tone],
        font: "body",
        weight: "normal",
        text: "label11",
        uppercase: true,
        tracking: "label",
      },
      focusRing: false,
    },
  };
}
