import { ICON_BUTTON_DEFAULTS, iconButtonPlayfulRecipe } from "@bauhaus/core";
import type { IconButtonOwnProps, IconButtonSize, IconButtonVariant } from "@bauhaus/core";
import { ButtonBase } from "../../_base/Button/ButtonBase";
import type { NativeButtonExtras } from "../../_base/Button/types";

export type IconButtonPlayfulVariant = IconButtonVariant;
export type IconButtonPlayfulSize = IconButtonSize;
export type IconButtonPlayfulProps = IconButtonOwnProps & NativeButtonExtras;

/** Playful round icon button. `aria-label` is its accessible name. */
export function IconButtonPlayful({ "aria-label": ariaLabel, variant, size, accessibilityLabel, ...rest }: IconButtonPlayfulProps) {
  const { root } = iconButtonPlayfulRecipe({
    variant: variant ?? ICON_BUTTON_DEFAULTS.playful.variant,
    size: size ?? ICON_BUTTON_DEFAULTS.playful.size,
    disabled: rest.disabled === true,
  });
  return <ButtonBase {...rest} accessibilityLabel={accessibilityLabel ?? ariaLabel} recipe={root} />;
}
