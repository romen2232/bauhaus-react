import type { ReactNode } from "react";

export type ArrowLinkDirection = "right" | "up-right";
export type ArrowLinkSize = "sm" | "md" | "lg" | "hero";

export type ArrowLinkOwnProps = {
  href: string;
  direction?: ArrowLinkDirection;
  size?: ArrowLinkSize;
  children?: ReactNode;
};
