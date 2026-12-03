import { BUTTON_DEFAULTS, buttonPlayfulRecipe } from "@bauhaus/core";
import type { ButtonPlayfulOwnProps, ButtonSize } from "@bauhaus/core";
import type { ComponentProps } from "react";
import { toClassName } from "../../../adapter/to-class-name.js";
import type { FillColor } from "../../../lib/palette.js";
import { ButtonBase, type ButtonBaseProps } from "../../_base/Button/ButtonBase.js";

export type ButtonPlayfulVariant = NonNullable<ButtonPlayfulOwnProps["variant"]>;
export type ButtonPlayfulSize = ButtonSize;

type BaseProps = Omit<ButtonPlayfulOwnProps, "href"> & {
  /** Fill color for the `color` variant. Text color is chosen for contrast. */
  color?: FillColor;
  className?: string;
};

type AsButton = BaseProps & Omit<ComponentProps<"button">, keyof BaseProps> & { href?: undefined };
type AsLink = BaseProps & Omit<ComponentProps<"a">, keyof BaseProps> & { href: string };

export type ButtonPlayfulProps = AsButton | AsLink;

/** Playful pill button. Renders an `<a>` when `href` is given. */
export function ButtonPlayful(props: ButtonPlayfulProps) {
  const { variant, color, size, ...rest } = props;
  const { root } = buttonPlayfulRecipe({
    variant: variant ?? BUTTON_DEFAULTS.playful.variant,
    color: color ?? BUTTON_DEFAULTS.playful.color,
    size: size ?? BUTTON_DEFAULTS.playful.size,
    disabled: rest.disabled === true,
  });
  return <ButtonBase {...(rest as ButtonBaseProps)} classes={{ root: toClassName(root) }} />;
}
