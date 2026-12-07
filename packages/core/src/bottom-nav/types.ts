import type { ReactNode } from "react";

export type BottomNavItem = {
  /** Destination of the item. It is also the list key, so keep it unique. */
  href: string;
  /** Name of the destination: the visible text with `showLabels`, otherwise read by screen readers only. */
  label: string;
  /** Icon shown for the item; hidden from screen readers. */
  icon: ReactNode;
  /**
   * Marks the page the user is on (`aria-current="page"` on web) and styles it as selected.
   * @default false
   */
  current?: boolean;
};

export type BottomNavOwnProps = {
  /** Accessible name of the navigation landmark. */
  label: string;
  /** The destinations, left to right. Each is a `BottomNavItem`. */
  items: BottomNavItem[];
  /**
   * Show text labels; otherwise they stay available to screen readers only.
   * @default false
   */
  showLabels?: boolean;
};
