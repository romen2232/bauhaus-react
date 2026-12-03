/** Hex values, one per `--color-bh-*` variable (camelCase here, kebab-case in CSS). Lowercase, like theme.css. */
export const color = {
  paper: "#f4efe6",
  paperWhite: "#ffffff",
  ink: "#111111",
  charcoal: "#464646",
  rule: "#e5e5e5",
  muted: "#b5b5b5",
  mutedText: "#6e6a64",
  red: "#ea4535",
  yellow: "#f5b62a",
  blue: "#1f5fd8",
  navy: "#1a2340",
  sky: "#00a8fc",
  pink: "#ff77a8",
  orange: "#f06030",
  sand: "#f5cf8a",
  teal: "#0c3c54",
  khaki: "#b4a890",
} as const;

/** The Swiss accent follows red. It is a reference, so a user who overrides `--color-bh-red` moves it too. */
export const accent = { ref: "red" } as const satisfies { ref: keyof typeof color };

export type ColorToken = keyof typeof color | "accent";

/** Contrast notes emitted next to the variable in theme.css. */
export const colorNotes: Partial<Record<ColorToken, string>> = {
  muted: "decoration only: fails text contrast",
  yellow: "fill only, never text",
};

/** Ordered groups, used to lay out theme.css. */
export const colorGroups: readonly { title: string; keys: readonly ColorToken[]; comment?: string }[] = [
  { title: "Neutrals", keys: ["paper", "paperWhite", "ink", "charcoal", "rule", "muted", "mutedText"] },
  { title: "Primary triad", keys: ["red", "yellow", "blue"] },
  { title: "Playful extended", keys: ["navy", "sky", "pink", "orange"] },
  { title: "Soft look surface", keys: ["sand"] },
  {
    title: "Swiss single accent: fills, rules and text >= 24px only (fails AA for small text)",
    keys: ["accent"],
  },
  { title: "Reserved for later looks", keys: ["teal", "khaki"] },
];
