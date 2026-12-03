import { BUTTON_DEFAULTS, buttonPlayfulRecipe } from "@bauhaus/core";
import type { ButtonPlayfulOwnProps, ButtonSize } from "@bauhaus/core";
import { ButtonBase } from "../../_base/Button/ButtonBase";
import type { NativeButtonExtras } from "../../_base/Button/types";

export type ButtonPlayfulVariant = NonNullable<ButtonPlayfulOwnProps["variant"]>;
export type ButtonPlayfulSize = ButtonSize;
export type ButtonPlayfulProps = ButtonPlayfulOwnProps & NativeButtonExtras;

/** Playful pill button. Pressing it shows the web hover lift and hard shadow. */
export function ButtonPlayful({ variant, color, size, ...rest }: ButtonPlayfulProps) {
  const { root } = buttonPlayfulRecipe({
    variant: variant ?? BUTTON_DEFAULTS.playful.variant,
    color: color ?? BUTTON_DEFAULTS.playful.color,
    size: size ?? BUTTON_DEFAULTS.playful.size,
    disabled: rest.disabled === true,
  });
  return <ButtonBase {...rest} recipe={root} />;
}
