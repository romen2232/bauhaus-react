import type { Look } from "./LookContext";

/**
 * Corner rule for site chrome: one corner style per view. Soft sections take the soft radius and
 * clip their content; every other look stays sharp (the Playful and Swiss components bring circles).
 */
export function surfaceRadius(look: Look): string {
  return look === "soft" ? "rounded-bh-soft overflow-hidden" : "";
}
