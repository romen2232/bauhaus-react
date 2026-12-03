import type { ReactNode } from "react";

export type TextLinkArrow = "right" | "up-right" | "down";

export type TextLinkOwnProps = {
  href: string;
  /** Optional trailing arrow; decorative, so it never joins the accessible name. */
  arrow?: TextLinkArrow;
  children: ReactNode;
};
