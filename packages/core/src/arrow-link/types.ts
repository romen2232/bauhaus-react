import type { ReactNode } from "react";

export type ArrowLinkDirection = "right" | "up-right";
export type ArrowLinkSize = "sm" | "md" | "lg" | "hero";

export type ArrowLinkOwnProps = {
  /** Where the link goes. Native opens it with `Linking`. */
  href: string;
  /** Which way the arrow points; `up-right` is the usual sign for leaving the site. */
  direction?: ArrowLinkDirection;
  /** Type size; `hero` is a headline-sized link. */
  size?: ArrowLinkSize;
  /** Link text. It is the accessible name: the arrow is hidden from screen readers. */
  children?: ReactNode;
};
