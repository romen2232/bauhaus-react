import { ICON_BUTTON_DEFAULTS, iconButtonSoftRecipe } from "@bauhaus/core";
import type { IconButtonOwnProps, IconButtonSize } from "@bauhaus/core";
import type { ComponentProps } from "react";
import { toClassName } from "../../../adapter/to-class-name.js";
import { IconButtonBase, type IconButtonBaseProps } from "../../_base/IconButton/IconButtonBase.js";

export type IconButtonSoftSize = IconButtonSize;

type Own = Pick<IconButtonOwnProps, "aria-label" | "variant" | "size" | "children">;

export type IconButtonSoftProps =
  | (Own & Omit<ComponentProps<"button">, keyof Own> & { href?: undefined })
  | (Own & Omit<ComponentProps<"a">, keyof Own> & Required<Pick<IconButtonOwnProps, "href">> & Pick<IconButtonOwnProps, "disabled">);

/** Soft circular icon button (carousel arrows, menu toggles, FAB). Renders `<a>` when `href` is given. */
export function IconButtonSoft(props: IconButtonSoftProps) {
  const { variant = ICON_BUTTON_DEFAULTS.soft.variant, size = ICON_BUTTON_DEFAULTS.soft.size, ...rest } = props;
  const { root } = iconButtonSoftRecipe({ variant, size, disabled: rest.disabled === true });
  return <IconButtonBase {...(rest as IconButtonBaseProps)} classes={{ root: toClassName(root) }} />;
}
