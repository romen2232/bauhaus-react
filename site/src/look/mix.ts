import type { SingleLook } from "./LookContext";

/** The look of each landing screen, in screen order: always a permutation of the three looks. */
export type Mix = readonly [SingleLook, SingleLook, SingleLook];

const L: readonly SingleLook[] = ["playful", "swiss", "soft"];

export const MIXES: readonly Mix[] = L.flatMap((a) =>
  L.filter((b) => b !== a).flatMap((b) => L.filter((c) => c !== a && c !== b).map((c): Mix => [a, b, c])),
);

export function serializeMix(mix: Mix): string {
  return mix.join(",");
}

export function isMix(value: unknown): value is Mix {
  return Array.isArray(value) && MIXES.some((mix) => mix.length === value.length && mix.every((look, i) => look === value[i]));
}

export function parseMix(value: string | null): Mix | null {
  if (value === null) return null;
  const parts = value.split(",");
  return isMix(parts) ? (MIXES.find((mix) => serializeMix(mix) === value) ?? null) : null;
}

/**
 * Picks a mix uniformly from the ones that differ from `previous` (any of the six when `previous`
 * is not a valid mix). `random` returns a number in [0, 1); out-of-range values are clamped.
 */
export function pickMix(previous: unknown, random: () => number): Mix {
  const candidates = isMix(previous) ? MIXES.filter((mix) => serializeMix(mix) !== serializeMix(previous)) : MIXES;
  const value = random();
  const unit = Number.isFinite(value) ? Math.min(Math.max(value, 0), 1) : 0;
  return candidates[Math.min(candidates.length - 1, Math.floor(unit * candidates.length))]!;
}
