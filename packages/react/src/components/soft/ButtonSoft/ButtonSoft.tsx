import { BUTTON_DEFAULTS, buttonSoftRecipe } from "@bauhaus/core";
import type { ButtonOwnProps, ButtonSize, ButtonSoftOwnProps } from "@bauhaus/core";
import type { ComponentProps } from "react";
import { toClassName } from "../../../adapter/to-class-name.js";
import { ButtonBase, type ButtonBaseProps } from "../../_base/Button/ButtonBase.js";

export type ButtonSoftVariant = NonNullable<ButtonSoftOwnProps["variant"]>;
export type ButtonSoftSize = ButtonSize;

type BaseProps = Omit<ButtonSoftOwnProps, "href"> & {
  /** Extra classes for the button or link, merged after the look's own so conflicting Tailwind utilities win. */
  className?: string;
};

type AsButton = BaseProps & Omit<ComponentProps<"button">, keyof BaseProps> & { href?: undefined };
type AsLink = BaseProps & Omit<ComponentProps<"a">, keyof BaseProps> & Required<Pick<ButtonOwnProps, "href">>;

export type ButtonSoftProps = AsButton | AsLink;

/** Soft pill button: tonal fills, no borders, no movement. Renders an `<a>` when `href` is given. */
export function ButtonSoft(props: ButtonSoftProps) {
  const { variant, tone, size, ...rest } = props;
  const { root } = buttonSoftRecipe({
    variant: variant ?? BUTTON_DEFAULTS.soft.variant,
    tone: tone ?? BUTTON_DEFAULTS.soft.tone,
    size: size ?? BUTTON_DEFAULTS.soft.size,
    disabled: rest.disabled === true,
  });
  return <ButtonBase {...(rest as ButtonBaseProps)} classes={{ root: toClassName(root) }} />;
}
