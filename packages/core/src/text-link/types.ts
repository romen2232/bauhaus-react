import type { ReactNode } from "react";

export type TextLinkArrow = "right" | "up-right" | "down";

export type TextLinkOwnProps = {
  /** Where the link goes. Native opens it with `Linking`. */
  href: string;
  /** Optional trailing arrow; decorative, so it never joins the accessible name. */
  arrow?: TextLinkArrow;
  /** Link text. */
  children: ReactNode;
};
