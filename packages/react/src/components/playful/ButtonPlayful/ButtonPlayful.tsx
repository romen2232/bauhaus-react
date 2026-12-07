import { BUTTON_DEFAULTS, buttonPlayfulRecipe } from "@bauhaus/core";
import type { ButtonPlayfulOwnProps, ButtonSize } from "@bauhaus/core";
import type { ComponentProps } from "react";
import { toClassName } from "../../../adapter/to-class-name.js";
import { ButtonBase, type ButtonBaseProps } from "../../_base/Button/ButtonBase.js";

export type ButtonPlayfulVariant = NonNullable<ButtonPlayfulOwnProps["variant"]>;
export type ButtonPlayfulSize = ButtonSize;

type BaseProps = Omit<ButtonPlayfulOwnProps, "href"> & { className?: string };

type AsButton = BaseProps & Omit<ComponentProps<"button">, keyof BaseProps> & { href?: undefined };
type AsLink = BaseProps & Omit<ComponentProps<"a">, keyof BaseProps> & { href: string };

export type ButtonPlayfulProps = AsButton | AsLink;

/** Playful pill button. Renders an `<a>` when `href` is given. */
export function ButtonPlayful(props: ButtonPlayfulProps) {
  const { variant, tone, size, ...rest } = props;
  const { root } = buttonPlayfulRecipe({
    variant: variant ?? BUTTON_DEFAULTS.playful.variant,
    tone: tone ?? BUTTON_DEFAULTS.playful.tone,
    size: size ?? BUTTON_DEFAULTS.playful.size,
    disabled: rest.disabled === true,
  });
  return <ButtonBase {...(rest as ButtonBaseProps)} classes={{ root: toClassName(root) }} />;
}
