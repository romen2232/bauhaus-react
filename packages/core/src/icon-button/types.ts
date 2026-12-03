import type { ButtonOwnProps } from "../button/types.ts";

export type IconButtonVariant = "solid" | "outline";
export type IconButtonSize = "sm" | "md" | "lg";

export type IconButtonOwnProps = ButtonOwnProps & {
  /** Required: icon-only buttons have no visible text. */
  "aria-label": string;
  /** Soft renders `outline` as a sand fill: that look has no borders. */
  variant?: IconButtonVariant;
  /** `lg` is the floating action button size. */
  size?: IconButtonSize;
};
