export type GrainDot = { x: number; y: number; size: number; opacity: number };

/** Print grain on native: a fixed dot field in a square tile (react-native-svg has no feTurbulence). */
export const GRAIN = { seed: 7, tile: 64, count: 180 } as const;

/** A small seeded generator (mulberry32): the same seed always gives the same dots. */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const round = (n: number) => +n.toFixed(2);

/** `count` dots inside a `tile`×`tile` square. Deterministic. */
export function grainDots(seed: number, tile: number, count: number): GrainDot[] {
  const next = mulberry32(seed);
  return Array.from({ length: count }, () => ({
    x: round(next() * tile),
    y: round(next() * tile),
    size: 1 + Math.floor(next() * 2),
    opacity: round(0.35 + next() * 0.6),
  }));
}
