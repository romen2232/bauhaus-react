import { color } from "@bauhaus/tokens";
import type { SoftTone } from "@bauhaus/tokens";

const channels = (hex: string): [number, number, number] => {
  const n = Number.parseInt(hex.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

/** sRGB mix: `weightA` of `a` plus the rest of `b`, rounded per channel, as lowercase `#rrggbb`. */
export function mixHex(a: string, b: string, weightA: number): string {
  const [ca, cb] = [channels(a), channels(b)];
  const mixed = ca.map((v, i) => Math.round(v * weightA + (cb[i] as number) * (1 - weightA)));
  return `#${mixed.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

export type DarkenTone = SoftTone | "sand" | "paper";

/**
 * The Soft hover step as data (mixed 90% / 10%). Red steps towards paper, because a darker red
 * drops ink text below WCAG AA; every other tone steps towards ink.
 */
export const DARKEN: Record<DarkenTone, { base: string; mixWith: string }> = {
  red: { base: color.red, mixWith: color.paper },
  yellow: { base: color.yellow, mixWith: color.ink },
  blue: { base: color.blue, mixWith: color.ink },
  neutral: { base: color.charcoal, mixWith: color.ink },
  sand: { base: color.sand, mixWith: color.ink },
  paper: { base: color.paper, mixWith: color.ink },
};
