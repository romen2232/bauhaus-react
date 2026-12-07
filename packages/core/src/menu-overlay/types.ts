import type { ReactNode } from "react";
import type { OverlayStateProps } from "../overlay/types.ts";
import type { Recipe } from "../recipe/types.ts";

export type MenuLink = {
  /** Destination of the link. It is also the list key, so keep it unique. Pressing a link closes the menu. */
  href: string;
  /** Text of the link. */
  label: string;
  /**
   * Marks the page the user is on.
   * @default false
   */
  current?: boolean;
};

export type MenuOverlayOwnProps = OverlayStateProps & {
  /** Visible label and accessible name of the button that opens the menu. */
  triggerLabel: string;
  /** Accessible name of the menu dialog (web: a visually hidden heading). */
  title: string;
  /** The menu entries, top to bottom. Each is a `MenuLink`. */
  links: MenuLink[];
  /** Extra content under the links, e.g. a social list. */
  secondary?: ReactNode;
};

/** What a menu overlay recipe returns. `link` reads `current` and `hover`. */
export type MenuOverlayRecipe = Recipe<"trigger" | "overlay" | "panel" | "close" | "list" | "item" | "link" | "secondary">;
