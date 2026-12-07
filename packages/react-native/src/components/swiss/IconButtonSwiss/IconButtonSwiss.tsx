import { ICON_BUTTON_DEFAULTS, iconButtonSwissRecipe } from "@bauhaus/core";
import type { IconButtonOwnProps, IconButtonSize, IconButtonVariant } from "@bauhaus/core";
import { ButtonBase } from "../../_base/Button/ButtonBase";
import type { NativeButtonExtras } from "../../_base/Button/types";

export type IconButtonSwissVariant = IconButtonVariant;
export type IconButtonSwissSize = IconButtonSize;
export type IconButtonSwissProps = IconButtonOwnProps & NativeButtonExtras;

/** Swiss square icon button. `aria-label` is its accessible name. */
export function IconButtonSwiss({ "aria-label": ariaLabel, variant, size, accessibilityLabel, ...rest }: IconButtonSwissProps) {
  const { root } = iconButtonSwissRecipe({
    variant: variant ?? ICON_BUTTON_DEFAULTS.swiss.variant,
    size: size ?? ICON_BUTTON_DEFAULTS.swiss.size,
    disabled: rest.disabled === true,
  });
  return <ButtonBase {...rest} accessibilityLabel={accessibilityLabel ?? ariaLabel} recipe={root} />;
}
