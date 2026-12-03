/** Props that hide a decorative element from screen readers, like `aria-hidden` on web. */
export const HIDDEN = {
  accessibilityElementsHidden: true,
  importantForAccessibility: "no-hide-descendants",
} as const;

/** Image a11y props: `alt` is what makes RN expose an image to VoiceOver; an empty alt is decorative, like on web. */
export const imageA11y = (alt: string) =>
  alt === "" ? ({ alt, accessible: false, ...HIDDEN } as const) : ({ alt, accessibilityLabel: alt } as const);
