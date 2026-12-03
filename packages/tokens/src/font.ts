export type FontToken = "display" | "body" | "grotesk" | "mono";
export type FontWeightToken = "normal" | "bold" | "black";

/**
 * `css` is the web font stack. `native` maps a weight to the family name the app must register:
 * the library never loads fonts.
 */
export const font: Record<FontToken, { css: string; native: Partial<Record<FontWeightToken, string>> }> = {
  display: {
    css: '"Outfit", "Jost", ui-sans-serif, system-ui, sans-serif',
    native: { normal: "Outfit-Regular", bold: "Outfit-Bold", black: "Outfit-Black" },
  },
  body: {
    css: '"Inter Variable", "Inter", ui-sans-serif, system-ui, sans-serif',
    native: { normal: "Inter-Regular", bold: "Inter-Bold" },
  },
  grotesk: {
    css: '"Inter Tight", "Inter Variable", "Inter", ui-sans-serif, system-ui, sans-serif',
    native: { normal: "InterTight-Regular", bold: "InterTight-Bold" },
  },
  mono: { css: "ui-monospace, SFMono-Regular, Menlo, monospace", native: {} },
};
