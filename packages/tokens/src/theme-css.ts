import { accent, color, colorGroups, colorNotes } from "./color.ts";
import type { ColorToken } from "./color.ts";
import { font } from "./font.ts";
import { animate, keyframesCss } from "./motion.ts";
import { radius } from "./radius.ts";
import { shadow } from "./shadow.ts";

const kebab = (name: string) => name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

const colorLine = (key: ColorToken): string => {
  const value = key === "accent" ? `var(--color-bh-${accent.ref})` : color[key];
  const note = colorNotes[key];
  return `  --color-bh-${kebab(key)}: ${value};${note ? ` /* ${note} */` : ""}`;
};

const shadowCss = (s: { x: number; y: number; color: keyof typeof color }) =>
  `${s.x}px ${s.y}px 0 0 var(--color-bh-${kebab(s.color)})`;

/** The full text of `theme.css`, generated from the token objects. */
export function buildThemeCss(): string {
  const colors = colorGroups.map((g) => [`  /* ${g.title} */`, ...g.keys.map(colorLine)].join("\n"));
  const fonts = (Object.keys(font) as (keyof typeof font)[]).map((k) => `  --font-bh-${k}: ${font[k].css};`);
  return `/*
 * bauhaus-react design tokens (Tailwind CSS v4). Generated from @bauhaus/tokens: do not edit by hand.
 * Import after \`@import "tailwindcss";\` and override any --*-bh-* variable after the import.
 */
@theme static {
${colors.join("\n\n")}

  /* Typography */
${fonts.join("\n")}

  /* Radius: Soft look panels */
  --radius-bh-soft: ${radius.soft}px;
  /* Soft radius for elements under 32px (checkbox, bar ends): 20px would round them into pills */
  --radius-bh-soft-sm: ${radius.softSm}px;

  /* Elevation: hard offset, never blurred */
  --shadow-bh-hard: ${shadowCss(shadow.hard)};
  --shadow-bh-hard-lg: ${shadowCss(shadow.hardLg)};

  /* Kinetic decoration */
${Object.entries(animate)
  .map(([k, v]) => `  --animate-bh-${k}: ${v};`)
  .join("\n")}

${keyframesCss}
}
`;
}
