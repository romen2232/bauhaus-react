import { ICON_BUTTON_DEFAULTS, iconButtonSoftRecipe } from "@bauhaus/core";
import type { IconButtonOwnProps, IconButtonSize, IconButtonVariant } from "@bauhaus/core";
import { ButtonBase } from "../../_base/Button/ButtonBase";
import type { NativeButtonExtras } from "../../_base/Button/types";

export type IconButtonSoftVariant = IconButtonVariant;
export type IconButtonSoftSize = IconButtonSize;
export type IconButtonSoftProps = IconButtonOwnProps & NativeButtonExtras;

/** Soft round icon button. `aria-label` is its accessible name. */
export function IconButtonSoft({ "aria-label": ariaLabel, variant, size, accessibilityLabel, ...rest }: IconButtonSoftProps) {
  const { root } = iconButtonSoftRecipe({
    variant: variant ?? ICON_BUTTON_DEFAULTS.soft.variant,
    size: size ?? ICON_BUTTON_DEFAULTS.soft.size,
    disabled: rest.disabled === true,
  });
  return <ButtonBase {...rest} accessibilityLabel={accessibilityLabel ?? ariaLabel} recipe={root} />;
}
