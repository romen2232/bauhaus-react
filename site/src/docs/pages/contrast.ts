/** WCAG 2.2 relative luminance of a `#rrggbb` colour. */
const luminance = (hex: string): number => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
};

/** WCAG contrast ratio between two `#rrggbb` colours, from 1 to 21. */
export const contrastRatio = (a: string, b: string): number => {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (high! + 0.05) / (low! + 0.05);
};

/** Cut, not rounded, to two decimals, so a near miss never reads as a pass. */
export const formatRatio = (ratio: number): string => `${(Math.floor(ratio * 100) / 100).toFixed(2)}:1`;

/** Text grade: AA from 4.5:1; from 3:1 only for large text (24px, or 18.66px bold). */
export const grade = (ratio: number): "AA" | "Large only" | "Fail" => (ratio >= 4.5 ? "AA" : ratio >= 3 ? "Large only" : "Fail");
