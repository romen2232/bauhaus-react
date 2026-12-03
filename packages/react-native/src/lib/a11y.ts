/** Props that hide a decorative element from screen readers, like `aria-hidden` on web. */
export const HIDDEN = {
  accessibilityElementsHidden: true,
  importantForAccessibility: "no-hide-descendants",
} as const;
