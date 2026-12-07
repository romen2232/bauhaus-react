import type { FillColor, SoftTone } from "@bauhaus/tokens";
import type { ReactNode } from "react";

export type ButtonPlayfulVariant = "solid" | "outline" | "color";
export type ButtonSoftVariant = "solid" | "outline" | "color";
export type ButtonSwissVariant = "solid" | "outline" | "color";
export type ButtonSize = "sm" | "md" | "lg";

export type ButtonOwnProps = { disabled?: boolean; href?: string; children: ReactNode };

export type ButtonPlayfulOwnProps = ButtonOwnProps & {
  variant?: ButtonPlayfulVariant;
  /** Fill colour for the `color` variant. Text colour is chosen for contrast. */
  tone?: FillColor;
  /** @deprecated Renamed to `tone` in 1.0. */
  color?: never;
  size?: ButtonSize;
};
export type ButtonSoftOwnProps = ButtonOwnProps & {
  /** `outline` is a sand fill: the Soft look has no borders. */
  variant?: ButtonSoftVariant;
  /** Meaning-carrying tone for the `color` variant. Text color is chosen for contrast. */
  tone?: SoftTone;
  size?: ButtonSize;
};
export type ButtonSwissOwnProps = ButtonOwnProps & { variant?: ButtonSwissVariant; size?: ButtonSize };
