import type { SoftTone } from "@bauhaus/tokens";
import type { ColorToken } from "@bauhaus/tokens";

/** The SVG fill of a Soft tone; `neutral` is charcoal. */
export const softToneFill = (tone: SoftTone): ColorToken => (tone === "neutral" ? "charcoal" : tone);
