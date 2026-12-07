import { BUTTON_DEFAULTS, buttonSwissRecipe } from "@bauhaus/core";
import type { ButtonOwnProps, ButtonSize, ButtonSwissOwnProps } from "@bauhaus/core";
import type { ComponentProps } from "react";
import { toClassName } from "../../../adapter/to-class-name.js";
import { ButtonBase, type ButtonBaseProps } from "../../_base/Button/ButtonBase.js";

export type ButtonSwissVariant = NonNullable<ButtonSwissOwnProps["variant"]>;
export type ButtonSwissSize = ButtonSize;

type BaseProps = Omit<ButtonSwissOwnProps, "href"> & {
  /** Extra classes for the button or link, merged after the look's own so conflicting Tailwind utilities win. */
  className?: string;
};

type AsButton = BaseProps & Omit<ComponentProps<"button">, keyof BaseProps> & { href?: undefined };
type AsLink = BaseProps & Omit<ComponentProps<"a">, keyof BaseProps> & Required<Pick<ButtonOwnProps, "href">>;

export type ButtonSwissProps = AsButton | AsLink;

/** Swiss button with square geometry at every size. Renders an `<a>` when `href` is given. */
export function ButtonSwiss(props: ButtonSwissProps) {
  const { variant, size, ...rest } = props;
  const { root } = buttonSwissRecipe({
    variant: variant ?? BUTTON_DEFAULTS.swiss.variant,
    size: size ?? BUTTON_DEFAULTS.swiss.size,
    disabled: rest.disabled === true,
  });
  return <ButtonBase {...(rest as ButtonBaseProps)} classes={{ root: toClassName(root) }} />;
}
