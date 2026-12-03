import { BUTTON_DEFAULTS, buttonSwissRecipe } from "@bauhaus/core";
import type { ButtonSize, ButtonSwissOwnProps } from "@bauhaus/core";
import { ButtonBase } from "../../_base/Button/ButtonBase";
import type { NativeButtonExtras } from "../../_base/Button/types";

export type ButtonSwissVariant = NonNullable<ButtonSwissOwnProps["variant"]>;
export type ButtonSwissSize = ButtonSize;
export type ButtonSwissProps = ButtonSwissOwnProps & NativeButtonExtras;

/** Swiss button with square geometry, except for the small pill. Pressing it shows the hover colours. */
export function ButtonSwiss({ variant, size, ...rest }: ButtonSwissProps) {
  const { root } = buttonSwissRecipe({
    variant: variant ?? BUTTON_DEFAULTS.swiss.variant,
    size: size ?? BUTTON_DEFAULTS.swiss.size,
    disabled: rest.disabled === true,
  });
  return <ButtonBase {...rest} recipe={root} />;
}
