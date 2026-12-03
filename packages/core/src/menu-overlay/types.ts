import type { ReactNode } from "react";
import type { OverlayStateProps } from "../overlay/types.ts";
import type { Recipe } from "../recipe/types.ts";

export type MenuLink = { href: string; label: string; current?: boolean };

export type MenuOverlayOwnProps = OverlayStateProps & {
  /** Visible label and accessible name of the button that opens the menu. */
  triggerLabel: string;
  /** Accessible name of the menu dialog (web: a visually hidden heading). */
  title: string;
  links: MenuLink[];
  /** Extra content under the links, e.g. a social list. */
  secondary?: ReactNode;
};

/** What a menu overlay recipe returns. `link` reads `current` and `hover`. */
export type MenuOverlayRecipe = Recipe<"trigger" | "overlay" | "panel" | "close" | "list" | "item" | "link" | "secondary">;
