import { ICON_BUTTON_DEFAULTS, iconButtonSwissRecipe } from "@bauhaus/core";
import type { IconButtonOwnProps, IconButtonSize } from "@bauhaus/core";
import type { ComponentProps } from "react";
import { toClassName } from "../../../adapter/to-class-name.js";
import { IconButtonBase, type IconButtonBaseProps } from "../../_base/IconButton/IconButtonBase.js";

export type IconButtonSwissSize = IconButtonSize;

type Own = Pick<IconButtonOwnProps, "aria-label" | "variant" | "size" | "children">;

export type IconButtonSwissProps =
  | (Own & Omit<ComponentProps<"button">, keyof Own> & { href?: undefined })
  | (Own & Omit<ComponentProps<"a">, keyof Own> & Required<Pick<IconButtonOwnProps, "href">> & Pick<IconButtonOwnProps, "disabled">);

/** Swiss square icon button, solid by default. Renders `<a>` when `href` is given. */
export function IconButtonSwiss(props: IconButtonSwissProps) {
  const { variant = ICON_BUTTON_DEFAULTS.swiss.variant, size = ICON_BUTTON_DEFAULTS.swiss.size, ...rest } = props;
  const { root } = iconButtonSwissRecipe({ variant, size, disabled: rest.disabled === true });
  return <IconButtonBase {...(rest as IconButtonBaseProps)} classes={{ root: toClassName(root) }} />;
}
