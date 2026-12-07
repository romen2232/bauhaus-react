import type { FillColor, SoftTone } from "@bauhaus/tokens";
import type { ReactNode } from "react";

export type ButtonPlayfulVariant = "solid" | "outline" | "color";
export type ButtonSoftVariant = "solid" | "outline" | "color";
export type ButtonSwissVariant = "solid" | "outline" | "color";
export type ButtonSize = "sm" | "md" | "lg";

export type ButtonOwnProps = {
  /**
   * Greys the control out and blocks presses. A disabled link also drops its `href` and leaves the tab order.
   * @default false
   */
  disabled?: boolean;
  /** Turns the button into a link to this address (`<a>` on web, opened with `Linking` on native). */
  href?: string;
  /** The button label, or its icon for icon-only buttons. */
  children: ReactNode;
};

export type ButtonPlayfulOwnProps = ButtonOwnProps & {
  /** Surface style: `solid` is the primary action, `outline` the secondary one, and `color` fills with `tone`. */
  variant?: ButtonPlayfulVariant;
  /** Fill colour for the `color` variant. Text colour is chosen for contrast. */
  tone?: FillColor;
  /** @deprecated Renamed to `tone` in 1.0. */
  color?: never;
  /** Height and text size of the button. */
  size?: ButtonSize;
};
export type ButtonSoftOwnProps = ButtonOwnProps & {
  /** Surface style: `solid` is the primary action, `outline` the secondary one, and `color` fills with `tone`. `outline` is a sand fill: the Soft look has no borders. */
  variant?: ButtonSoftVariant;
  /** Meaning-carrying tone for the `color` variant. Text color is chosen for contrast. */
  tone?: SoftTone;
  /** Height and text size of the button. */
  size?: ButtonSize;
};
export type ButtonSwissOwnProps = ButtonOwnProps & {
  /** Surface style: `solid` is the primary action, `outline` the secondary one, and `color` fills with the Swiss accent. */
  variant?: ButtonSwissVariant;
  /** Height and text size of the button. */
  size?: ButtonSize;
};
