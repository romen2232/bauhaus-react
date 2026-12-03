import { BUTTON_DEFAULTS, buttonSoftRecipe } from "@bauhaus/core";
import type { ButtonSize, ButtonSoftOwnProps } from "@bauhaus/core";
import { ButtonBase } from "../../_base/Button/ButtonBase";
import type { NativeButtonExtras } from "../../_base/Button/types";

export type ButtonSoftVariant = NonNullable<ButtonSoftOwnProps["variant"]>;
export type ButtonSoftSize = ButtonSize;
export type ButtonSoftProps = ButtonSoftOwnProps & NativeButtonExtras;

/** Soft pill button: tonal fills, no borders. Pressing it darkens the fill. */
export function ButtonSoft({ variant, tone, size, ...rest }: ButtonSoftProps) {
  const { root } = buttonSoftRecipe({
    variant: variant ?? BUTTON_DEFAULTS.soft.variant,
    tone: tone ?? BUTTON_DEFAULTS.soft.tone,
    size: size ?? BUTTON_DEFAULTS.soft.size,
    disabled: rest.disabled === true,
  });
  return <ButtonBase {...rest} recipe={root} />;
}
